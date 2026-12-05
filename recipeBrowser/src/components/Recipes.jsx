const Recipes = () => {
    return (
        <div id="recipes" className="flex flex-col items-center gap-6 mt-10">
            <h2 className="text-2xl font-bold">Recipes</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {/* Recipe cards will go here */}
            </div>
        </div>
    )
}

export default Recipes