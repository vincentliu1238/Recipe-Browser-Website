import { useState } from 'react'
import Search from './components/Search'
import Navbar from './components/Navbar'
import SurpriseButton from './components/SurpriseButton'
import DailyPick from './components/DailyPick'
import Recipes from './components/Recipes'
import Login from './components/Login'

function App() {
  return (
    <Login />
 
    /* comment
    <div className="App">
      <Navbar/>
      <h1 className="display mt-10">What's in your pantry?</h1>
      <Search/>

      <DailyPick/>
      <Recipes/>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2">
        <SurpriseButton/>
      </div>
      
    </div>
    */
  )
}

export default App
