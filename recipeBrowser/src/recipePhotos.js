import { apiUrl } from './api'

const photos = new Map([
  ['Banana Oat Pancakes', 'banana-oat-pancakes.png'],
  ['Bean & Cheese Quesadillas', 'bean-cheese-quesadillas.png'],
  ['Caprese Sandwich', 'caprese-sandwich.png'],
  ['Chicken & Veg Stir-Fry', 'chicken-veg-stir-fry.png'],
  ['Chickpea Coconut Curry', 'chickpea-coconut-curry.png'],
  ['Chocolate Brownies', 'chocolate-brownies.png'],
  ["Classic S'mores", 'classic-smores.png'],
  ['Clear-the-Fridge Veggie Soup', 'clear-the-fridge-veggie-soup.png'],
  ['Fluffy Pancakes', 'fluffy-pancakes.png'],
  ['Overripe Banana Bread', 'overripe-banana-bread.png'],
  ['Peanut Noodles', 'peanut-noodles.png'],
  ['Potato & Egg Hash', 'potato-egg-hash.png'],
  ['Scrambled Eggs', 'scrambled-eggs.png'],
  ['Shakshuka', 'shakshuka.png'],
  ["Skillet S'mores Dip", 'skillet-smores-dip.png'],
  ['Spinach & Cheese Omelette', 'spinach-cheese-omelette.png'],
  ['Thin Crepes', 'thin-crepes.png'],
  ['Tomato Garlic Pasta', 'tomato-garlic-pasta.png'],
  ['Veggie Fried Rice', 'veggie-fried-rice.png'],
  ['Yogurt Berry Parfait', 'yogurt-berry-parfait.png'],
])

export const recipePhoto = (recipe) => {
  if (recipe.imageUrl?.startsWith('/recipes/')) return apiUrl(recipe.imageUrl)
  if (recipe.imageUrl) return recipe.imageUrl

  const photo = photos.get(recipe.title)
  return photo ? `${import.meta.env.BASE_URL}recipe-photos/${photo}` : ''
}
