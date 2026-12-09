import { useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'
import Button from './Button'

const BookmarkButton = ({ recipeId }) => {
  const { user, toggleBookmark } = useAuth()
  const navigate = useNavigate()

  const saved = Boolean(user?.bookmarks.includes(recipeId))
  const handleClick = () => (user ? toggleBookmark(recipeId) : navigate('/login'))

  return (
    <Button onClick={handleClick} variant={saved ? 'accent' : 'default'} aria-pressed={saved}>
      {saved ? 'Bookmarked' : 'Bookmark'}
    </Button>
  )
}

export default BookmarkButton