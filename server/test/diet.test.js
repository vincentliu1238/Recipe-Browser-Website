import test from "node:test";
import assert from "node:assert/strict";
import { ALLERGIES, allergensIn, cleanDiet, itemWarnings, recipeProblems } from "../lib/diet.js";
import User from "../models/User.js";
import { allergyLabel, allergyOptions } from "../../recipeBrowser/src/Filters.js";

test("the profile accepts every allergy offered by the UI", async () => {
  assert.deepEqual(new Set(allergyOptions), new Set(ALLERGIES));
  assert.equal(allergyLabel("dairy"), "Dairy");
  assert.equal(allergyOptions.length, 10);
  const diet = cleanDiet({ allergies: [...allergyOptions, "unknown", "nuts"] });
  assert.deepEqual(diet.allergies, allergyOptions);
  await new User({ name: "Test", email: "test@example.com", passwordHash: "test", diet }).validate();
});

test("separate peanut and tree nut options preserve existing combined warnings", () => {
  assert.deepEqual(allergensIn("peanut butter"), ["peanuts"]);
  assert.deepEqual(allergensIn("almond milk"), ["tree nuts"]);
  assert.deepEqual(cleanDiet({ allergies: ["nuts"] }).allergies, ["peanuts", "tree nuts"]);
  assert.deepEqual(itemWarnings("cashews", { allergies: ["nuts"] }), ["tree nuts"]);
  assert.ok(allergensIn("peanut butter and milk").includes("dairy"));
});

test("ingredient warnings and recipe checks use the same terms", () => {
  const samples = {
    dairy: "whey", eggs: "eggs", fish: "salmon", shellfish: "shrimp", sesame: "tahini",
    soy: "tofu", wheat: "whole-wheat flour", gluten: "barley", peanuts: "peanuts",
    "tree nuts": "walnuts",
  };
  for (const [key, name] of Object.entries(samples)) {
    const diet = { allergies: [key] };
    assert.deepEqual(itemWarnings(name, diet), [key]);
    assert.deepEqual(recipeProblems({ ingredients: [{ name }] }, diet), [`${key}: ${name}`]);
  }
});
