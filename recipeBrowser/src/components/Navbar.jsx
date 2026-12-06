import { Link } from 'react-router'

const Navbar = () =>{
    return (
        <nav className="flex items-center gap-6 bg-chocolate text-cream p-4">
            <h4 className="title mr-auto">S'mores</h4>
            <a href="#home" className="hover:text-toast">Home</a>
            <a href="#recipes" className="hover:text-toast">Recipes</a>

            <Link to="/bookmarks" className="hover:text-toast">
                Bookmarks
            </Link>
            
            <a href="#post" className="hover:text-toast">Posts</a>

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