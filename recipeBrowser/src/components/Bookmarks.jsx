import { Link } from "react-router"
import Recipes from "./Recipes"

function Bookmarks(){
    //Temporary recipes are placed inside. If you want to see the empty state of the bookmark page, comment recipes inside
    const bookmarks= [
        {
            id: 1,
            title:"Classic S'mores",
            description:"A campfire favorite!",
            cookTime: 10,
            ingredientCount: 3,
            imageUrl: ""
        },
        {
            id: 2,
            title:"Chocolate Brownies",
            description:"Rich chocolate brownies.",
            cookTime:30,
            ingredientCount:5,
            imageUrl: ""
        }
    ]

    let content 

    if(bookmarks.length > 0){
        content =<Recipes recipes={bookmarks} title="Saved Recipes" />
    }

    else{
        content=
        <div className="mx-auto mt-16 flex max-w-2xl flex-col items-center rounded-3xl bg-white px-8 py-12 text-center shadow-md">
            {/*Bookmark empty look */}
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-graham">
                <span className="text-5xl">🔖</span>
            </div>

            <h2 className="font-title text-3xl font-bold">
                No Bookmarks Yet!
            </h2>

            <p className="mt-3 max-w-md text-lg">
                Looks like your campfire is missing some recipes.
                Explore our collection and save your favorites!
            </p>

            <Link
                to="/"
                className="mt-6 rounded-full bg-toast px-6 py-3 font-bold text-white transition hover:bg-chocolate"
            >
                Browse Recipes
            </Link>

        </div>
    }
    return(
        <div>
            <nav className=" flex items-center justify-between bg-chocolate text-cream px-9 py-5">
                <h1 className="title">S'mores</h1>

                <Link to="/" className="hover:text-toast">
                    Back to Home
                </Link>
            </nav>

            {/* Header */}
            <div className="mx-auto mt-10 grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center rounded-3xl bg-graham px-10 py-8">

                {/* left side */}
                <div></div>

                {/* Center */}
                <div className="text-center">
                    <h1 className="title text-4xl text-center">
                        My Bookmarks
                    </h1>

                    <p className="mt-2 text-lg text-center">
                        Your saved marshmallows, all in one campfire!
                    </p>

                </div>

                {/* Right side (Marshmallow picture) */}
                <img 
                    src="/Marshmallow.png"
                    alt="Marshmallow on a stick"
                    className="h-32 w-auto justify-self-end object-contain"
                />

            </div>

            {content}
        </div>
    )
}

export default Bookmarks