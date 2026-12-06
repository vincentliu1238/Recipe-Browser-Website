const placeholder = {
    title: "Campfire S'mores",
    description: "A classic campfire treat made with graham crackers, chocolate, and marshmallows.",
    cookTime: 10,
    ingredientCount: 3,
    imageUrl: '',
}

const DailyPick = () => {
    return (
        <section className="mx-auto mt-10 max-w-6xl px-4">
            <div className="flex flex-col overflow-hidden rounded-3xl bg-chocolate text-cream shadow-lg md:flex-row">
                <div className="flex min-h-72 items-center justify-center bg-darker-graham text-chocolate md:w-1/2">
                    {placeholder.imageUrl ? (
                        <img src={placeholder.imageUrl} alt={placeholder.title} className="h-full w-full object-cover" />
                    ) : (
                        <p className="text-white px-4 py-2 mb-4">Image not available</p>
                    )}
                </div>

                <div className="flex flex-col items-start justify-center gap-4 p-8 md:w-1/2 md:p-11">
                    <p className="font-bold text-toast">Tonight's Campfire Pick</p>
                    <h2 className="font-title text-4xl font-bold">{placeholder.title}</h2>
                    <p className="text-lg leading-relaxed">{placeholder.description}</p>

                    <p>{placeholder.cookTime} min · {placeholder.ingredientCount} ingredients</p>

                </div>
            </div>
        </section>
    )
}

export default DailyPick