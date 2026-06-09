const Product = () => {
  const fruits = ["Apple", "Banana", "Mango", "Orange"];
  const users = [
  {id:1, name:"Ijaz"},
  {id:2, name:"Ali"},
  {id:3, name:"Khan"}
]
const products = [
  {id:1, title:"Phone", price:500},
  {id:2, title:"Laptop", price:1000},
  {id:3, title:"Watch", price:200}
]
const isLoggedIn = true
const isAdmin = true
  return <>

    {fruits.map((fruit) => (
        <p>{fruit}</p>
    ))}

    {users.map((user) => (
            <p key={user.id}> Name : {user.name}</p>
    ))}

    {products.map((product) => (
        <div key={product.id}>
            <p> Title  : {product.title}</p>
            <p>Price : {product.price}</p>
        </div>
    ))}

    {<p>{isLoggedIn ? "welocme User" : "Failed"}</p>}
    {isAdmin && <p>Admin Panel</p>}
  </>;
};
export default Product;
