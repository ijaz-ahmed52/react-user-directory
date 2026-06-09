import { useState } from "react"

const Form = () => {
   const [name , setName] = useState("")
    const [email , setEmail] = useState("")
    const [message , setMessage] = useState("")
    const [select , setSelect] = useState("")
    const [radio , setRadio] = useState("")
    const [terms , setTerms] = useState(false)
    const [error , setError] = useState("")
    const handleSubmit = (e) => {
         e.preventDefault()
        if(name === ""){
           return setError("Please Enter your Name")
        }else{
            setError("")
        }
        if(email === ""){
           return setError("Please Enter your Email")
        }else{
            setError("")
        }

        setError("succefully Register")
    }
    return(
        <>
       <form className=" flex flex-col gap-4 max-w-md mx-auto p-6 rounded-lg shadow-md border" onSubmit={handleSubmit}>
        <h2 className="text-2xl text-blue-500">Student Registration Form</h2>
         <div>
            <label>Name : </label>
            <input className="rounded border p-2 w-full " type="text" value={name} onChange={(e) => setName(e.target.value)}/>

        </div>
        <div>
            <label>Email : </label>
            <input className="rounded border p-2 w-full mb-3" type="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
        </div>
        <div>
            <label>Message : </label>
            <textarea className="border" value={message} onChange={(e) => setMessage(e.target.value)}></textarea>
        </div>
        <div>
            <label>City :</label>
            <select value={select} onChange={(e) => setSelect(e.target.value)}>
                <option value="">select City </option>
                <option value="Peshawer">Peshawer </option>
                <option value="Lahore">Lahore </option>
                <option value="Karachi">Karachi </option>
            </select>
        </div>
        <div>
            <label>Gender : </label>
           <div className="flex gap-2">
             <input type="radio" value={ "Male"} checked={radio === "Male"} onChange={(e) => setRadio(e.target.value)}/>Male
             <input type="radio" value={ "Female"} checked={radio === "Female"} onChange={(e) => setRadio(e.target.value)}/>Female
           </div>
        </div>
        <div>
            <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)}/> Accept Terms
        </div>
        <button className="bg-blue-500 text-white px-4 py-2 rounded" type="submit">Submit</button>
            <p className="text-red-600">{error}</p>
       </form>
        </>
    )
}

export default Form