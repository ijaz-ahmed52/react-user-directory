const UserCard = ({users , search , loading })=> {
  const filtered = users.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
  if(loading) return <h3>Loading....</h3>
  if(filtered.length === 0) return <h3>No Users Found....</h3>
    return(
    <>
   <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-4">
    {filtered.map((user) => (
      <div key={user.id} className="bg-white rounded-2xl shadow-md hover:shadow-lg border-gray-100 p-6 transition hover:-translate-y-1">
          <h2 className="text-xl font-bold text-gray-900 mb-2">{user.name}</h2>
          <h3 className="text-blue-600 text-sm font-medium mb-3">{user.email}</h3>
          <div className="space-y-2 text-gray-600 text-sm">
            <p>📱 {user.phone}</p>
            <p>🏢 {user.company.name}</p>
            <p>📍 {user.address.city}</p>
          </div>
        </div>
    ))}
   </div>
    </>
    )
    
}
export default UserCard