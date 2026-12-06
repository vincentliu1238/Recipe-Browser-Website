import Home from './components/Home'
import Login from './components/Login'
import Bookmarks from './components/Bookmarks'
import Signup from './components/Signup'
import Posts from './components/Posts'
import PostRecipe from './components/PostRecipe'

import { Routes, Route } from 'react-router'

function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} /> 
      <Route path="/bookmarks" element={<Bookmarks />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/posts" element={<Posts />} />
      <Route path="/posts/new" element={<PostRecipe />} />
    </Routes>
  )
}

export default App
