import Picture from './Picture'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { api } from '../api'
import { categoryPicture } from '../Filters'
import { recipePhoto } from '../recipePhotos'

// One featured recipe a day, shown above the full list
const DailyPick = () => {
  const [recipe, setRecipe] = useState(null)

  useEffect(() => {
    api('/recipes/daily')
      .then(setRecipe)
      .catch(() => setRecipe(null))
  }, [])

  if (!recipe) return null
  const photo = recipePhoto(recipe)

  return (
    <section className="page-shell mt-6" aria-labelledby="daily-pick">
      <div className="flex items-center gap-4 rounded-2xl border border-graham bg-linear-to-r from-graham/40 to-white p-3 sm:gap-5 sm:pr-6">
        <div className="flex size-18 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-graham/30 sm:size-24">
          {photo ? (
            <img src={photo} alt="" className="h-full w-full object-cover" />
          ) : (
            <Picture name={categoryPicture[recipe.category] ?? 'plate'} className="size-10 sm:size-14" />
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-6 gap-y-2">
          <div className="min-w-0 flex-1 basis-40">
            <p className="text-xs font-bold tracking-widest text-chocolate uppercase">Daily pick</p>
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
