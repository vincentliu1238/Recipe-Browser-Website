import Button from './Button'

const Navbar = ({ onLogin}) =>{
    return (
        <nav className="flex items-center gap-6 bg-chocolate text-cream p-4">
            <h4 className="title mr-auto">S'mores</h4>
            <a href="#home" className="hover:text-toast">Home</a>
            <a href="#recipes" className="hover:text-toast">Recipes</a>
            <a href="#bookmarks" className="hover:text-toast">Bookmarks</a>
            <a href="#post" className="hover:text-toast">Posts</a>
            <Button onClick={onLogin}>Login</Button>
        </nav>
    )
}

export default Navbar