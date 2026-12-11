export const categories = ['breakfast', 'lunch', 'dinner', 'dessert', 'snack']
export const dietTags = ['vegetarian', 'vegan', 'gluten-free']

export const defaultFilters = {
  q: '',
  category: 'all',
  have: [],
  tags: [],
  maxTime: null,
  almost: false,
}

export const capitalize = (word) => word.charAt(0).toUpperCase() + word.slice(1)

// Shown when a recipe has no photo, so cards are still easy to tell apart
//Temporary use emoji to represent each category
export const categoryPicture = {
  breakfast: 'breakfast',
  lunch: 'lunch',
  dinner: 'dinner',
  dessert: 'dessert',
  snack: 'snack',
}


// Allergies people can set on the Household page (matches the server's list)
export const allergyOptions = ['dairy', 'eggs', 'gluten', 'nuts', 'soy', 'fish', 'shellfish', 'sesame']

export const money = (cents) => `$${(Math.abs(cents) / 100).toFixed(2)}`