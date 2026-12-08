import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import Navbar from './Navbar'
import BookmarkButton from './BookmarkButton'
import { api } from '../api'
import { capitalize } from '../Filters'

// One recipe: photo, ingredients and steps. Opens from a recipe card, the daily pick or Surprise Me.
const RecipeDetail = () => {

  //getting recipe ID from the URL
  const { id } = useParams()
  const [recipe, setRecipe] = useState(null)
  const [error, setError] = useState('')

  //fetching the recipe with useEffect
  useEffect(() => {
    let ignore = false
    api(`/recipes/${id}`)
      .then((data) => {
        if (!ignore) setRecipe(data)
      })
      .catch((err) => {
        if (!ignore) setError(err.message)
      })
    return () => {
      ignore = true
    }
  }, [id])

  return (
    <div className="pb-16">
      <Navbar />

      <main className="mx-auto mt-10 max-w-4xl px-4">
        <Link to="/" className="font-bold underline hover:text-toast">
          Back to recipes
        </Link>

        {error && <p className="mt-10 text-center text-xl">{error}</p>}
        {!error && !recipe && <p className="mt-10 text-center text-xl">Loading...</p>}

        {recipe && (
          <article className="mt-6 overflow-hidden rounded-3xl bg-white shadow-lg">
            <div className="flex h-64 items-center justify-center bg-graham">
              {recipe.imageUrl ? (
                <img src={recipe.imageUrl} alt={recipe.title} className="h-full w-full object-cover" />
              ) : (
                <span>Recipe photo</span>
              )}
            </div>

            <div className="p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="font-title text-4xl font-bold">{recipe.title}</h1>
                  <p className="mt-2">
                    {capitalize(recipe.category)} · {recipe.cookTime} min
                    {recipe.author?.name && ` · by ${recipe.author.name}`}
                  </p>
                </div>
                <BookmarkButton recipeId={recipe._id} />
              </div>

              {recipe.description && <p className="mt-4 text-lg">{recipe.description}</p>}

              {recipe.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {recipe.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-graham px-3 py-1 text-sm font-bold">
                      {capitalize(tag)}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <section>
                  <h2 className="font-title text-2xl font-bold">Ingredients</h2>
                  <ul className="mt-3 flex flex-col gap-1">
                    {recipe.ingredients.map((item, index) => (
                      <li key={index}>
                        {item.amount} {item.name}
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h2 className="font-title text-2xl font-bold">Steps</h2>
                  <ol className="mt-3 flex list-decimal flex-col gap-2 pl-6">
                    {recipe.steps.map((step, index) => (
                      <li key={index}>{step}</li>
                    ))}
                  </ol>
                </section>
              </div>
            </div>
          </article>
        )}
      </main>
    </div>
  )
}

export default RecipeDetail