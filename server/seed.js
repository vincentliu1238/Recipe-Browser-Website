import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Recipe from "./models/Recipe.js";

if (process.env.NODE_ENV === "production") {
  console.error("Refusing to seed a production database.");
  process.exit(1);
}
if (!process.env.MONGO_URI) {
  console.error("Missing MONGO_URI. Copy .env.example to .env and fill it in.");
  process.exit(1);
}

//Demo Account
const DEMO_EMAIL = "demo@smores.test";
const DEMO_PASSWORD = "campfire123";

const recipe = (
  title,
  category,
  cookTime,
  tags,
  description,
  ingredients,
  steps,
) => ({
  title,
  category,
  cookTime,
  tags,
  description,
  ingredients: ingredients.map(([amount, name]) => ({ amount, name })),
  steps,
});

//Recipes just to see what it would look like
const samples = [
  recipe(
    "Fluffy Pancakes",
    "breakfast",
    20,
    ["vegetarian"],
    "Tall, soft pancakes for slow mornings.",
    [
      ["2 cups", "flour"],
      ["2", "eggs"],
      ["1 1/2 cups", "milk"],
      ["2 tbsp", "butter"],
      ["2 tbsp", "sugar"],
    ],
    [
      "Whisk the flour and sugar together.",
      "Beat in the eggs, milk and melted butter until just combined.",
      "Cook ladlefuls on a buttered pan until golden on both sides.",
    ],
  ),
  recipe(
    "Skillet S'mores Dip",
    "dessert",
    15,
    ["vegetarian"],
    "Melted chocolate under toasted marshmallows, with graham crackers for dipping.",
    [
      ["1 1/2 cups", "chocolate"],
      ["2 cups", "marshmallows"],
      ["8", "graham crackers"],
    ],
    [
      "Heat the oven to 450F (230C).",
      "Spread the chocolate in an oven-safe skillet and cover with marshmallows.",
      "Bake for 5 to 7 minutes until golden, then dip.",
    ],
  ),
  recipe(
    "Scrambled Eggs",
    "breakfast",
    10,
    ["vegetarian", "gluten-free"],
    "Soft, creamy eggs in ten minutes.",
    [
      ["3", "eggs"],
      ["1 tbsp", "butter"],
    ],
    [
      "Beat the eggs with a pinch of salt.",
      "Melt the butter over low heat.",
      "Stir gently until just set and serve right away.",
    ],
  ),
  recipe(
    "Thin Crepes",
    "breakfast",
    35,
    ["vegetarian"],
    "Paper-thin crepes for sweet or savory fillings.",
    [
      ["1 cup", "flour"],
      ["2", "eggs"],
      ["1 1/2 cups", "milk"],
      ["2 tbsp", "butter"],
    ],
    [
      "Blend everything into a thin batter and rest it for 15 minutes.",
      "Swirl a thin layer into a hot buttered pan.",
      "Flip when the edges lift, about a minute per side.",
    ],
  ),
  recipe(
    "Classic S'mores",
    "dessert",
    10,
    ["vegetarian"],
    "The campfire favorite.",
    [
      ["8", "graham crackers"],
      ["4 bars", "chocolate"],
      ["8", "marshmallows"],
    ],
    [
      "Toast the marshmallows over the fire until golden.",
      "Sandwich a marshmallow and some chocolate between two crackers.",
      "Squish and eat.",
    ],
  ),
  recipe(
    "Chocolate Brownies",
    "dessert",
    40,
    ["vegetarian"],
    "Rich, fudgy brownies.",
    [
      ["1/2 cup", "butter"],
      ["1 cup", "sugar"],
      ["2", "eggs"],
      ["1/3 cup", "cocoa"],
      ["1/2 cup", "flour"],
    ],
    [
      "Melt the butter and stir in the sugar, eggs and cocoa.",
      "Fold in the flour.",
      "Bake at 350F (175C) for 25 minutes.",
    ],
  ),
  recipe(
    "Tomato Garlic Pasta",
    "dinner",
    25,
    ["vegan"],
    "A simple weeknight pasta.",
    [
      ["200 g", "pasta"],
      ["4", "tomatoes"],
      ["3 cloves", "garlic"],
      ["2 tbsp", "olive oil"],
    ],
    [
      "Boil the pasta until tender.",
      "Fry the garlic in olive oil, then add chopped tomatoes and simmer.",
      "Toss the pasta in the sauce.",
    ],
  ),
  recipe(
    "Veggie Fried Rice",
    "dinner",
    20,
    ["vegetarian"],
    "Great with leftover rice.",
    [
      ["3 cups", "rice"],
      ["2", "eggs"],
      ["1 cup", "peas"],
      ["1", "carrots"],
      ["2 tbsp", "soy sauce"],
    ],
    [
      "Scramble the eggs in a hot pan and set aside.",
      "Fry the carrots and peas, then add the rice.",
      "Stir in the eggs and soy sauce.",
    ],
  ),
  recipe(
    "Caprese Sandwich",
    "lunch",
    10,
    ["vegetarian"],
    "Fresh, no cooking needed.",
    [
      ["2 slices", "bread"],
      ["4 slices", "mozzarella"],
      ["1", "tomatoes"],
      ["4 leaves", "basil"],
    ],
    [
      "Layer the mozzarella, tomato and basil on the bread.",
      "Season, close the sandwich and slice.",
    ],
  ),
];

try {
  await mongoose.connect(process.env.MONGO_URI);

  let demo = await User.findOne({ email: DEMO_EMAIL });
  if (!demo) {
    demo = await User.create({
      name: "Demo Cook",
      email: DEMO_EMAIL,
      passwordHash: await bcrypt.hash(DEMO_PASSWORD, 10),
    });
  }

  await Recipe.deleteMany({ author: demo._id });
  await Recipe.insertMany(
    samples.map((sample) => ({ ...sample, author: demo._id })),
  );

  console.log(`Added ${samples.length} sample recipes.`);
  console.log(`Demo login:  ${DEMO_EMAIL}  /  ${DEMO_PASSWORD}`);
} catch (err) {
  console.error("Seeding failed:", err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
