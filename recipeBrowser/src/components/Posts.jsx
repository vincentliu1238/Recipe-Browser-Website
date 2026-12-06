import { Link } from "react-router"
import Navbar from "./Navbar"
import Recipes from "./Recipes"

function Posts() {
  const posts = [
    { id: 1, title: "My Pancakes", cookTime: 20, ingredientCount: 4, imageUrl: "" },
    { id: 2, title: "Campfire Chili", cookTime: 45, ingredientCount: 9, imageUrl: "" },
  ]

  return (
    <div>
            <nav className=" flex items-center justify-between bg-chocolate text-cream px-9 py-5">
                <h1 className="title">S'mores</h1>

                <Link to="/" className="hover:text-toast">
                    Back to Home
                </Link>
            </nav>

        <div className="mx-auto mt-10 flex max-w-6xl items-center justify-between rounded-3xl bg-graham px-10 py-8">
            <div>
              <h1 className="font-title text-4xl font-bold">My Posts</h1>
              <p className="mt-2 text-lg">Recipes you've shared with the campfire.</p>
            </div>

            <Link
              to="/posts/new"
              className="rounded-full bg-toast px-6 py-3 font-bold text-white transition hover:bg-chocolate"
            >
                + Post a recipe
            </Link>
        </div>

        {posts.length > 0 ? (
            <Recipes recipes={posts} title="Your Recipes" id="your-recipes" />
        ) : (
            <div className="mx-auto mt-16 max-w-2xl rounded-3xl bg-white px-8 py-12 text-center shadow-md">
              <h2 className="font-title text-3xl font-bold">No posts yet!</h2>
              <p className="mt-3 text-lg">Share your first recipe and light the campfire.</p>
              <Link
                to="/posts/new"
                className="mt-6 inline-block rounded-full bg-toast px-6 py-3 font-bold text-white hover:bg-chocolate"
              >
                Post a recipe
              </Link>
            </div>
        )}
    </div>
  )
}

export default Posts