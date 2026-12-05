import { useState } from 'react'
import Button from './Button'

function App() {
  return (
    <div className="App">
      <nav className="flex items-center gap-6 bg-chocolate text-cream p-4">

        <h4 className="title mr-auto">S'mores</h4>

        <a href="#recipes" className="hover:text-toast">Recipes</a>
        <a href="#post" className="hover:text-toast">Post</a>

        <Button>Login</Button>
        
      </nav>

      <h1 className="display mt-10">What's in your pantry?</h1>


    </div>
  )
}

export default App
