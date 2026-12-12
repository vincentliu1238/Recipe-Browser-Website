import Picture from './Picture'
import { Link } from 'react-router'
import BookmarkButton from './BookmarkButton'
import { capitalize, categoryPicture } from '../Filters'
import { recipePhoto } from '../recipePhotos'

// How much of the recipe the user already has
export const MatchBar = ({ have, total }) => {
  const percent = Math.round((have / total) * 100)
  return (
    <div>
      <p className="text-sm font-bold">
        You have {have} of {total} ingredients
      </p>
      <div
        className="mt-1 h-2 overflow-hidden rounded-full bg-cream"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Ingredients you have"
      >
        <div className={`h-full rounded-full ${percent === 100 ? 'bg-leaf' : 'bg-toast-dark'}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

//recipes:the list to show (comes from the server)
// message: shown instead of cards while loading, on errors, or when the list is empty
// onDelete:pass a function to show a Delete button on each card (used on the Posts page)
// showBookmark: set false to hide the Bookmark button
// Recipes from the pantry search also carry have / missing / usesExpiring, which add a match bar
const Recipes = ({ recipes = [], title = 'Recipes', subtitle, id, embedded = false, message = '', onDelete, showBookmark = true }) => {
  return (
    <section id={id} className={embedded ? 'mt-3' : 'page-shell mt-8'}>
      <h2 aria-live="polite" className={embedded ? 'sr-only' : 'font-title text-3xl font-semibold tracking-tight'}>{title}</h2>
      {subtitle && <p className="mt-1 text-muted">{subtitle}</p>}

      {message && <p role="status" className="mt-5 rounded-2xl border border-line bg-white p-6 text-center text-muted">{message}</p>}

      <div className="recipe-grid mt-5">
        {recipes.map((recipe) => {
          const matched = Array.isArray(recipe.missing) && Array.isArray(recipe.have)
          const photo = recipePhoto(recipe)
          const count = recipe.ingredientCount ?? recipe.ingredients?.length
          return (
            <article
              key={recipe._id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm hover:border-darker-graham hover:shadow-md focus-within:border-darker-graham focus-within:shadow-md motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-1"
            >
              <Link to={`/recipes/${recipe._id}`} className="relative block" tabIndex={-1} aria-hidden="true">
                <div className="flex aspect-video items-center justify-center overflow-hidden bg-graham/25">
                  {photo ? (
                    <img src={photo} alt="" loading="lazy" className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" />
                  ) : (
                    <Picture name={categoryPicture[recipe.category] ?? 'plate'} className="size-14" />
                  )}
                </div>
              </Link>
              {showBookmark && <BookmarkButton recipeId={recipe._id} recipeTitle={recipe.title} />}

              <div className="flex flex-1 flex-col gap-2 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-widest text-toast-dark uppercase">{capitalize(recipe.category)}</span>
                  <span className="flex items-center gap-1.5 text-sm font-medium text-muted">
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                    {recipe.cookTime} min
                  </span>
                </div>
                <h3 className="font-title text-2xl leading-tight font-semibold">
                  <Link to={`/recipes/${recipe._id}`} className="hover:text-toast-dark">
                    {recipe.title}
                  </Link>
                </h3>

                {count != null && <p className="text-sm text-muted">{count} {count === 1 ? 'ingredient' : 'ingredients'}</p>}

                {matched && recipe.usesExpiring?.length > 0 && (
                  <p className="rounded-lg bg-cream px-3 py-2 text-sm font-semibold text-toast-dark">
                    Uses up: {recipe.usesExpiring.join(', ')}
                  </p>
                )}

                {recipe.tags?.length > 0 && (
                  <ul className="flex flex-wrap gap-1" aria-label="Diet">
                    {recipe.tags.map((tag) => (
                      <li key={tag} className="rounded-md bg-cream px-2 py-1 text-xs font-medium">
                        {capitalize(tag)}
                      </li>
                    ))}
                  </ul>
                )}

                {recipe.author?.name && <p className="text-sm">by {recipe.author.name}</p>}

                {matched && <MatchBar have={recipe.have.length} total={recipe.have.length + recipe.missing.length} />}

                {recipe.missing?.length > 0 && (
                  <p className="text-sm">
                    <strong>Missing:</strong> {recipe.missing.join(', ')}
                  </p>
                )}

                {recipe.myProblems?.length > 0 && (
                  <p className="rounded-xl bg-berry px-3 py-1 text-sm font-bold text-white">
                    <Picture name="warning" />Not for you: {recipe.myProblems.join(' · ')}
                  </p>
                )}

                {recipe.house?.notFor?.length > 0 && (
                  <p className="text-sm">
                    <Picture name="warning" />
                    Not for{' '}
                    {recipe.house.notFor
                      .map((p) => `${p.name} (${p.problems.map((x) => x.split(':')[0]).join(', ')})`)
                      .join(', ')}
                  </p>
                )}

                {recipe.roommateHas?.length > 0 && (
                  <p className="text-sm">
                    <Picture name="lock" />
                    {recipe.roommateHas.map((r) => `${r.ownerName} has ${r.ingredient}`).join(', ')}
                  </p>
                )}

                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
                  <Link to={`/recipes/${recipe._id}`} className="py-2 text-sm font-bold text-toast-dark hover:underline" aria-label={`View recipe for ${recipe.title}`}>
                    View recipe <span aria-hidden="true">→</span>
                  </Link>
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
          )
        })}
      </div>
    </section>
  )
}

export default Recipes
