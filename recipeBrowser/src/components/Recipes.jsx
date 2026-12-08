import { Link } from 'react-router'
import BookmarkButton from './BookmarkButton'

//recipes:the list to show (comes from the server)
// message: shown instead of cards while loading, on errors, or when the list is empty
// onDelete:pass a function to show a Delete button on each card (used on the Posts page)
// showBookmark: set false to hide the Bookmark button
const Recipes = ({ recipes = [], title = 'Recipes', id, message = '', onDelete, showBookmark = true }) => {
  return (
        <div id={id} className="mx-auto mt-16 grid w-full max-w-6xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 md:grid-cols-3">

            <h2 className="col-span-full text-center text-3xl font-bold">{title}</h2>

            {message && <p className="col-span-full text-center text-lg">{message}</p>}

            {recipes.map((recipe) => (
            <article
                key={recipe._id}
                className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
            >
            
            <Link to={`/recipes/${recipe._id}`} className="block">
              <div className="flex h-44 items-center justify-center bg-graham">
                {recipe.imageUrl ? (
                  <img src={recipe.imageUrl} alt={recipe.title} className="h-full w-full object-cover" />
                ) : (
                  <span>Recipe photo</span>
                )}
              </div>
            </Link>

            <div className="flex flex-1 flex-col gap-2 p-5">
                <h3 className="font-title text-xl font-bold">
                  <Link to={`/recipes/${recipe._id}`} className="hover:text-toast">
                    {recipe.title}
                  </Link>
                </h3>

                <p>
                    {recipe.cookTime} min · {recipe.ingredientCount} ingredients
                </p>

                {recipe.author?.name && <p className="text-sm">by {recipe.author.name}</p>}

                {recipe.missing?.length > 0 && (
                  <p className="text-sm font-semibold">You still need: {recipe.missing.join(', ')}</p>
                )}

                <div className="mt-auto flex gap-2 pt-2">
                  {showBookmark && <BookmarkButton recipeId={recipe._id} />}
                  {onDelete && (
                    <button
                      type="button"
                      onClick={() => onDelete(recipe)}
                      className="cursor-pointer rounded-full border-2 border-chocolate px-4 py-2 font-bold hover:bg-chocolate hover:text-cream"
                  >
                  Delete
                </button>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

export default Recipes