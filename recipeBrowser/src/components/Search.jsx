import { useState } from 'react'
import Filter from './Filter'
import Button from './Button'

const Search = ({ onSearch }) => {

  const [query, setQuery] = useState('')  
    const handleSubmit = (e) => {
      e.preventDefault()
      onSearch?.(query.trim())
  }

  return (
    <form onSubmit={handleSubmit} className="flex justify-center gap-2 mt-6 px-4">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for recipes..."
        aria-label="Search for recipes"
        className="w-full max-w-md bg-white border border-graham rounded-full px-5 py-3 focus:outline-none focus:ring-2 focus:ring-toast"
      />
      <Filter>Filter</Filter>
      
      <Button>Search</Button>
    </form>
  )
}

export default Search