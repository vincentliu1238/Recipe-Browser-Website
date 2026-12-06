import { useState } from "react"
import { Link, useNavigate } from "react-router"

const inputClass = "w-full rounded-lg border border-graham bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-toast"

function PostRecipe() {
    const navigate = useNavigate()
    const [title, setTitle] = useState("")
    const [cookTime, setCookTime] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log({ title, cookTime }) // replace with POST /api/recipes
        navigate("/posts") // go back to the list after posting
    }

  return (
    <div className="min-h-screen">
        <nav className="flex items-center justify-between bg-chocolate px-9 py-5 text-cream">
            <h1 className="title">S'mores</h1>
            <Link to="/posts" className="hover:text-toast">Back to My Posts</Link>
        </nav>

        <form onSubmit={handleSubmit} className="mx-auto mt-10 flex max-w-xl flex-col gap-5 rounded-2xl bg-white p-8 shadow-lg">
            <h2 className="title text-center">Share a recipe</h2>

            <label className="font-semibold">
                Recipe title
                <input value={title} onChange={(e) => setTitle(e.target.value)} required className={`${inputClass} mt-2 font-normal`} />
            </label>

            <label className="font-semibold">
                Cook time (minutes)
                <input type="number" min="1" value={cookTime} onChange={(e) => setCookTime(e.target.value)} required className={`${inputClass} mt-2 font-normal`} />
            </label>

            <button type="submit" className="rounded-full bg-toast py-3 font-bold text-white hover:bg-chocolate">
                Post recipe
            </button>
        </form>
    </div>
  )
}

export default PostRecipe