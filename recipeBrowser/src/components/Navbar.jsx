import { Link, useLocation, useNavigate } from 'react-router'

const Navbar = () =>{
    const { pathname } = useLocation()
    const navigate = useNavigate()

    const goToRecipes = () => {
        if (pathname === "/") {
            
            document.getElementById("recipes")?.scrollIntoView({ behavior: "smooth" }) // Just scroll at Home 
        } else {

            navigate("/", { state: { scrollTo: "recipes" } })// Go Home and Scroll 
        }
    }

    return (
        <nav className="flex items-center gap-6 bg-chocolate text-cream p-4">
            <h4 className="title mr-auto">S'mores</h4>
            
            <Link to="/" className="hover:text-toast">
                Home
            </Link>

            <button type="button" onClick={goToRecipes} className="hover:text-toast">
                Recipes
            </button>

            <Link to="/bookmarks" className="hover:text-toast">
                Bookmarks
            </Link>

            <Link to="/posts" className="hover:text-toast">
                Posts
            </Link>

            <Link 
                to="/login"
                className="bg-graham text-chocolate px-4 py-2 rounded-full font-bold hover:bg-toast"
            >
                Login
            </Link>
        </nav>
    )
}

export default Navbar