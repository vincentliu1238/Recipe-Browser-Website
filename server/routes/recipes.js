import { Router } from "express";
import mongoose from "mongoose";
import Recipe, { CATEGORIES, TAGS } from "server/models/Recipe.js";
import User from "server/models/User.js";
import requireAuth from "server/middleware/auth.js";

const router = Router();

const text = (value, max) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const csv = (value) =>
  typeof value === "string"
    ? value
        .split(",")
        .map((item) => item.trim().toLowerCase())
        .filter(Boolean)
        .slice(0, 30)
    : [];

function readRecipe(body = {}) {
  const title = text(body.title, 100);
  if (!title) return { error: "Please give your recipe a title." };

  const cookTime = Number(body.cookTime);
  if (!Number.isInteger(cookTime) || cookTime < 1 || cookTime > 1440) {
    return {
      error: "Cook time must be a whole number of minutes (1 to 1440).",
    };
  }

  const category = text(body.category, 20).toLowerCase();
  if (!CATEGORIES.includes(category)) {
    return { error: `Category must be one of: ${CATEGORIES.join(", ")}.` };
  }

  const imageUrl = text(body.imageUrl, 500);
  if (imageUrl && !/^https?:\/\//i.test(imageUrl)) {
    return { error: "The photo link must start with http:// or https://" };
  }

  const ingredients = (Array.isArray(body.ingredients) ? body.ingredients : [])
    .slice(0, 60)
    .map((item) => ({
      amount: text(item?.amount, 40),
      name: text(item?.name, 80).toLowerCase(),
    }))
    .filter((item) => item.name);
  if (ingredients.length === 0)
    return { error: "Add at least one ingredient." };

  const steps = (Array.isArray(body.steps) ? body.steps : [])
    .slice(0, 50)
    .map((step) => text(step, 1000))
    .filter(Boolean);
  if (steps.length === 0) return { error: "Add at least one step." };

  const tags = [
    ...new Set(
      (Array.isArray(body.tags) ? body.tags : [])
        .map((tag) => text(tag, 20).toLowerCase())
        .filter((tag) => TAGS.includes(tag)),
    ),
  ];

  return {
    data: {
      title,
      description: text(body.description, 300),
      imageUrl,
      category,
      cookTime,
      ingredients,
      steps,
      tags,
    },
  };
}

router.get("/", async (req, res) => {
  const { q, category, tags, maxTime, have, almost } = req.query;
  const filter = {};

  const search = text(q, 100);
  if (search) {
    const pattern = new RegExp(escapeRegex(search), "i");
    filter.$or = [{ title: pattern }, { "ingredients.name": pattern }];
  }

  const wantedCategory = text(category, 20).toLowerCase();
  if (CATEGORIES.includes(wantedCategory)) filter.category = wantedCategory;

  const wantedTags = csv(tags);
  if (wantedTags.length > 0) filter.tags = { $all: wantedTags };

  const longest = Number(maxTime);
  if (Number.isFinite(longest) && longest > 0)
    filter.cookTime = { $lte: longest };

  const recipes = await Recipe.find(filter)
    .sort({ createdAt: -1 })
    .limit(200)
    .populate("author", "name");

  const haveList = csv(have);
  if (haveList.length === 0) {
    return res.json(recipes);
  }

  const pantry = new Set(haveList);
  const allowedMissing = almost === "true" ? 2 : 0;

  const matches = recipes
    .map((recipe) => {
      const plain = recipe.toObject();
      plain.missing = plain.ingredients
        .map((item) => item.name)
        .filter((name) => !pantry.has(name));
      return plain;
    })
    .filter((recipe) => recipe.missing.length <= allowedMissing)
    .sort((a, b) => a.missing.length - b.missing.length);

  res.json(matches);
});

router.get("/mine", requireAuth, async (req, res) => {
  const recipes = await Recipe.find({ author: req.userId })
    .sort({ createdAt: -1 })
    .populate("author", "name");
  res.json(recipes);
});

router.get("/daily", async (req, res) => {
  const count = await Recipe.countDocuments();
  if (count === 0) return res.json(null);

  const day = Math.floor(Date.now() / 86_400_000);
  const recipe = await Recipe.findOne()
    .sort({ _id: 1 })
    .skip(day % count)
    .populate("author", "name");
  res.json(recipe);
});

router.get("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ error: "Recipe not found." });
  }
  const recipe = await Recipe.findById(req.params.id).populate(
    "author",
    "name",
  );
  if (!recipe) {
    return res.status(404).json({ error: "Recipe not found." });
  }
  res.json(recipe);
});

router.post("/", requireAuth, async (req, res) => {
  const { data, error } = readRecipe(req.body);
  if (error) return res.status(400).json({ error });

  const recipe = await Recipe.create({ ...data, author: req.userId });
  await recipe.populate("author", "name");
  res.status(201).json(recipe);
});

router.delete("/:id", requireAuth, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ error: "Recipe not found." });
  }

  const recipe = await Recipe.findOneAndDelete({
    _id: req.params.id,
    author: req.userId,
  });
  if (!recipe) {
    return res
      .status(404)
      .json({ error: "Recipe not found, or it is not yours." });
  }

  await User.updateMany(
    { bookmarks: recipe._id },
    { $pull: { bookmarks: recipe._id } },
  );
  res.json({ ok: true });
});

export default router;
