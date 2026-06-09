import { useEffect, useState } from "react";
import SearchBar from "./components/searchbar";
import UserCard from "./components/Card";



function App() {
const [search , setSearch] = useState("")
const [users , setUsers] = useState([])
const [loading , setLoading] = useState(true)
const [error , setError] = useState("")

useEffect(() => {
  const getUser = async () => {
  try {
      setLoading(true)
    const res = await fetch("https://jsonplaceholder.typicode.com/users")
    const data = await res.json()
    setUsers(data)
    setLoading(false)
  } catch (error) {
    setError("Failed to Fitch User")
  }
  }
  getUser()
} , [])

  return(
    <>
  <div className="min-h-screen bg-gray-50 p-8">
  <SearchBar search={search} setSearch={setSearch}/>
  <UserCard users={users} search={search} loading={loading}/>
</div>
  </>
  )
}
export default App;
