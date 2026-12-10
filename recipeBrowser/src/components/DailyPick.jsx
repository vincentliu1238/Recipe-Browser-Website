import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { api } from '../api'
import { categoryIcon } from '../Filters'

// One featured recipe a day, shown above the full list
const DailyPick = () => {
  const [recipe, setRecipe] = useState(null)

  useEffect(() => {
    api('/recipes/daily')
      .then(setRecipe)
      .catch(() => setRecipe(null))
  }, [])

  if (!recipe) return null

  return (
    <section className="mx-auto mt-6 max-w-6xl px-4 sm:px-6" aria-labelledby="daily-pick">
      <div className="flex items-center gap-4 rounded-2xl border border-line bg-white p-3 sm:gap-5">
        <div className="flex size-18 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-graham/30 sm:size-24">
          {recipe.imageUrl ? (
            <img src={recipe.imageUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="text-3xl sm:text-4xl" aria-hidden="true">
              {categoryIcon[recipe.category] ?? '🍽️'}
            </span>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-6 gap-y-2">
          <div className="min-w-0 flex-1 basis-40">
            <p className="text-xs font-semibold tracking-wide text-toast-dark uppercase">Daily pick</p>
            <h2 id="daily-pick" className="mt-1 font-title text-xl font-semibold sm:text-2xl">
              {recipe.title}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {recipe.cookTime} min · {recipe.ingredientCount} ingredients
            </p>
          </div>
          <Link
            to={`/recipes/${recipe._id}`}
            className="rounded-lg px-2 py-1 text-sm font-semibold text-toast-dark hover:bg-cream"
          >
            View recipe →
          </Link>
        </div>
      </div>
    </section>
  )
}

export default DailyPick
