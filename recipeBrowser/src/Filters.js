export const categories = ['breakfast', 'lunch', 'dinner', 'dessert', 'snack']
export const dietTags = ['vegetarian', 'vegan', 'gluten-free', '15 min or less', '30 min or less']

export const defaultFilters = {
  q: '',
  category: 'all',
  have: [],
  tags: [],
  maxTime: null,
  exclude: [],
  almost: false,
}

export const capitalize = (word) => word.charAt(0).toUpperCase() + word.slice(1)

// images when a thing has no photo
export const categoryPicture = {
  breakfast: 'breakfast',
  lunch: 'lunch',
  dinner: 'dinner',
  dessert: 'dessert',
  snack: 'snack',
}


// Allergies people can set on the Household page
export const allergyOptions = [
  'dairy', 'eggs', 'fish', 'shellfish', 'peanuts', 'tree nuts', 'wheat', 'soy', 'sesame',
  'gluten',
]

export const allergyLabel = capitalize

export const money = (cents) => `$${(Math.abs(cents) / 100).toFixed(2)}`
