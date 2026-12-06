const placeholder = [
    {id: 1, title: "Meh", description: "Meh.", cookTime: 30, ingredientCount: 5, imageUrl: ''},
    {id: 2, title: "Meh", description: "Meh.", cookTime: 30, ingredientCount: 5, imageUrl: ''},
    {id: 3, title: "Meh", description: "Meh.", cookTime: 30, ingredientCount: 5, imageUrl: ''},
    {id: 4, title: "Meh", description: "Meh.", cookTime: 30, ingredientCount: 5, imageUrl: ''},
    {id: 5, title: "Meh", description: "Meh.", cookTime: 30, ingredientCount: 5, imageUrl: ''},
    {id: 6, title: "Meh", description: "Meh.", cookTime: 30, ingredientCount: 5, imageUrl: ''},
]

const Recipes = ({ recipes = placeholder, title = "Recipes", id }) => {
  return (
        <div id={id} className="mx-auto mt-16 grid w-full max-w-6xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 md:grid-cols-3">
            <h1 className="col-span-full text-center text-3xl font-bold">{title}</h1>

            {recipes.map((recipe) => (
            <article
                key={recipe.id}
                className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
            >
            
            <div className="flex h-44 items-center justify-center bg-graham">
                {recipe.imageUrl ? (
                  <img src={recipe.imageUrl} alt={recipe.title} className="h-full w-full object-cover" />
                ) : (
                  <span>Recipe photo</span>
                )}
            </div>

            <div className="p-5">
                <h3 className="font-title text-xl font-bold">{recipe.title}</h3>
                <p className="mt-2">
                    {recipe.cookTime} min · {recipe.ingredientCount} ingredients
                </p>
            </div>

          </article>
        ))}
      </div>
    )
}

export default Recipes