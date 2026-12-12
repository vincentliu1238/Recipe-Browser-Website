// Works out whether a recipe or food item suits someone's diet and allergies,
// based on ingredient names. It can't see labels, so the app always says "check the packet".
import { normalize } from "./match.js";

export const DIETS = ["vegetarian", "vegan", "gluten-free"];
const wheat = ["wheat", "wheatmeal", "semolina", "spelt", "durum", "bulgur", "farro", "flour", "bread", "pasta", "noodle", "tortilla", "cracker", "graham", "soy sauce", "couscous"];
const peanuts = ["peanut", "groundnut", "arachis"];
const treeNuts = ["tree nut", "almond", "walnut", "cashew", "pecan", "hazelnut", "pistachio", "macadamia", "brazil nut"];

// Contains Allergen
const ALLERGEN_WORDS = {
  dairy: ["dairy", "milk", "butter", "cheese", "mozzarella", "parmesan", "cheddar", "yogurt", "cream", "ghee", "chocolate", "whey", "casein", "buttermilk"],
  eggs: ["egg", "mayonnaise", "mayo"],
  wheat,
  gluten: [...wheat, "gluten", "barley", "rye", "malt"],
  peanuts,
  "tree nuts": treeNuts,
  soy: ["soy", "soya", "soybean", "tofu", "edamame", "miso", "tempeh"],
  fish: ["fish", "tuna", "salmon", "cod", "anchovy", "sardine", "trout", "tilapia", "haddock"],
  shellfish: ["shellfish", "shrimp", "prawn", "crab", "lobster", "mussel", "clam", "oyster", "scallop", "squid", "calamari", "crawfish"],
  sesame: ["sesame", "tahini"],
};
export const ALLERGIES = Object.keys(ALLERGEN_WORDS);

// Ignore only the substitute phrase so "peanut butter and milk" still flags milk.
const dairySubstitutes = /\b(?:(?:coconut|oat|almond|soy|rice|cashew) milk|(?:peanut|almond|cashew|cocoa) butter)\b/g;

//Meat
const MEAT = ["chicken", "beef", "pork", "bacon", "ham", "turkey", "sausage", "lamb", "gelatin", "marshmallow"];
//Came from animal
const ANIMAL = ["honey"];

const phrases = (words) => words.map((word) => ` ${normalize(word)} `);
const meatWords = phrases(MEAT);
const animalWords = phrases(ANIMAL);
const keywords = Object.fromEntries(ALLERGIES.map((key) => [key, phrases(ALLERGEN_WORDS[key])]));
const hasWord = (text, words) => words.some((word) => text.includes(word));

// Which allergens one ingredient contains, e.g. "cheese" -> ["dairy"]
export function allergensIn(name) {
  const text = ` ${normalize(name).replaceAll("-", " ")} `;
  const dairyText = text.replace(dairySubstitutes, " ");
  return ALLERGIES.filter((key) => hasWord(key === "dairy" ? dairyText : text, keywords[key]));
}

const breaksDiet = (diet, name) => {
  const allergens = allergensIn(name);
  if (diet === "gluten-free") return allergens.includes("gluten");
  const text = ` ${normalize(name).replaceAll("-", " ")} `;
  const meaty = hasWord(text, meatWords) || allergens.includes("fish") || allergens.includes("shellfish");
  if (diet === "vegetarian") return meaty;
  if (diet === "vegan") {
    return meaty || allergens.includes("dairy") || allergens.includes("eggs") || hasWord(text, animalWords);
  }
  return false;
};

export const cleanDiet = (diet = {}) => ({
  tags: [...new Set((diet.tags ?? []).filter((tag) => DIETS.includes(tag)))],
  // Older profiles stored both nut preferences under one key.
  allergies: [...new Set((diet.allergies ?? [])
    .flatMap((key) => key === "nuts" ? ["peanuts", "tree nuts"] : [key])
    .filter((key) => ALLERGIES.includes(key)))],
});

// Reasons a recipe doesn't suit someone, e.g. ["vegan: eggs", "peanuts: peanut butter"].
export function recipeProblems(recipe, diet) {
  const { tags, allergies } = cleanDiet(diet);
  const names = recipe.ingredients.map((item) => item.name);
  const problems = [];

  for (const tag of tags) {
    // A recipe its author tagged for this diet is trusted
    if (recipe.tags?.includes(tag)) continue;
    const bad = names.filter((name) => breaksDiet(tag, name));
    if (bad.length) problems.push(`${tag}: ${bad.join(", ")}`);
  }
  for (const allergy of allergies) {
    const bad = names.filter((name) => allergensIn(name).includes(allergy));
    if (bad.length) problems.push(`${allergy}: ${bad.join(", ")}`);
  }
  return problems;
}

// Warnings for one fridge item, e.g. ["dairy"] for cheese if you're allergic to dairy
export function itemWarnings(name, diet) {
  const { tags, allergies } = cleanDiet(diet);
  const warnings = allergensIn(name).filter((allergen) => allergies.includes(allergen));
  for (const tag of tags) if (breaksDiet(tag, name)) warnings.push(`not ${tag}`);
  return warnings;
}

// For a household: who can eat this recipe and who can't (and why)
export function houseFit(recipe, members) {
  const people = members.map((m) => ({
    _id: m._id,
    name: m.name.split(" ")[0],
    problems: recipeProblems(recipe, m.diet),
  }));
  return {
    everyone: people.every((p) => p.problems.length === 0),
    notFor: people.filter((p) => p.problems.length > 0),
  };
}
