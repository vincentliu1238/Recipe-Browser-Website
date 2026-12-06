import Home from './components/Home'
import Login from './components/Login'
import Bookmarks from './components/Bookmarks'
import Signup from './components/Signup'

import { Routes, Route } from 'react-router'

function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} /> 
      <Route path="/bookmarks" element={<Bookmarks />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  )
}

export default App
