import { Link, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  // Scrolls only when clicked. From another page, go Home first and ask it to scroll.
  const goToRecipes = () => {
    if (pathname === '/') {
      document.getElementById('recipes')?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/', { state: { scrollTo: 'recipes' } })
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 bg-chocolate p-4 text-cream">
      <Link to="/" className="title mr-auto">S'mores</Link>

      <Link to="/" className="hover:text-toast">Home</Link>

      <button type="button" onClick={goToRecipes} className="cursor-pointer hover:text-toast">
        Recipes
      </button>

      <Link to="/bookmarks" className="hover:text-toast">Bookmarks</Link>
      <Link to="/posts" className="hover:text-toast">Posts</Link>

      {user ? (
        <>
          <span className="hidden sm:inline">Hi, {user.name.split(' ')[0]}</span>
          <button
            type="button"
            onClick={handleLogout}
            className="cursor-pointer rounded-full bg-graham px-4 py-2 font-bold text-chocolate hover:bg-toast"
          >
            Logout
          </button>
        </>
      ) : (
        <Link
          to="/login"
          className="rounded-full bg-graham px-4 py-2 font-bold text-chocolate hover:bg-toast"
        >
          Login
        </Link>
      )}
    </nav>
  )
}

export default Navbar