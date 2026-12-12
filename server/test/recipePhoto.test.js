import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import express from "express";
import jwt from "jsonwebtoken";
import sharp from "sharp";
import Recipe from "../models/Recipe.js";
import recipes from "../routes/recipes.js";

test("recipe photo upload and retrieval", async (t) => {
  const docs = new Map();
  t.mock.method(Recipe.prototype, "save", async function () {
    await this.validate();
    docs.set(String(this._id), this);
    return this;
  });
  t.mock.method(Recipe.prototype, "populate", async function () { return this; });
  t.mock.method(Recipe, "findById", (id) => ({
    select: (field) => {
      assert.equal(field, "photo");
      return docs.get(id);
    },
  }));

  const app = express();
  app.use(express.json());
  app.use("/recipes", recipes);
  const server = app.listen(0, "127.0.0.1");
  t.after(() => server.close());
  await once(server, "listening");
  const base = `http://127.0.0.1:${server.address().port}`;
  process.env.JWT_SECRET = "local-test";
  const token = jwt.sign({ id: "1234567890abcdef12345678" }, process.env.JWT_SECRET);
  const headers = { Authorization: `Bearer ${token}` };
  const recipe = JSON.stringify({
    title: "Toast", category: "breakfast", cookTime: 5,
    ingredients: [{ name: "bread" }], steps: ["Toast the bread."],
  });
  function upload(bytes, format) {
    const body = new FormData();
    body.append("recipe", recipe);
    body.append("photo", new Blob([bytes], { type: `image/${format}` }), `toast.${format}`);
    return fetch(base + "/recipes", { method: "POST", headers, body });
  }

  for (const format of ["jpeg", "png"]) {
    const bytes = await sharp({
      create: { width: 1800, height: 900, channels: 3, background: "orange" },
    }).toFormat(format).toBuffer();
    const response = await upload(bytes, format);
    assert.equal(response.status, 201);
    const posted = await response.json();
    assert.equal(posted.photo, undefined);
    const photo = await fetch(base + posted.imageUrl);
    assert.equal(photo.headers.get("content-type"), "image/jpeg");
    const image = await sharp(await photo.arrayBuffer()).metadata();
    assert.equal(image.width, 1600);
    assert.equal(image.height, 800);
  }
  assert.equal((await upload(Buffer.from("not a photo"), "png")).status, 400);
  assert.equal((await upload(Buffer.alloc(5 * 1024 * 1024 + 1), "jpeg")).status, 413);
  const plain = await fetch(base + "/recipes", {
    method: "POST", headers: { ...headers, "Content-Type": "application/json" }, body: recipe,
  });
  assert.equal(plain.status, 201);
  assert.equal((await plain.json()).imageUrl, "");
  assert.equal(docs.size, 3);
});
