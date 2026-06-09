import { useState } from "react"

const SearchBar = ({search, setSearch}) => {
  return (
    <input 
      type="search" 
      value={search} 
      onChange={(e) => setSearch(e.target.value)} 
      placeholder="Search Users" 
      className="w-full max-w-md px-4 py-3 rounded-xl border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition shadow-sm mb-6"
    />
  )
}

export default SearchBar