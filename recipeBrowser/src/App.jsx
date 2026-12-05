import { useState } from 'react'
import Button from './Components/Button'
import Navbar from './Components/Navbar'

function App() {
  return (
    <div className="App">

      <Navbar />
      
      <h1 className="display mt-10">What's in your pantry?</h1>
      <p className="text-center mt-3 text-lg text-chocolate/70 px-4">
      Find delicious recipes using ingredients you already have at home.
      </p> 


      <div className="flex items-center gap-2 max-w-2xl mx-auto mt-8 px-4">
        <input 
          type="text" 
          placeholder="Enter ingredients..." 
          className='flex-1 rounded-full border border-graham px-5 py-3 outline-none focus:ring-2 focus:ring-toast'
        />
        <Button>Search</Button>
      </div>

    </div>
  )
}

export default App
