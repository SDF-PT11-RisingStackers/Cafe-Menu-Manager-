import {useState} from "react"

function AddItemForm({onAdd}){
    const [name, setName]=useState("")
    const [category, setCategory]=useState("Drinks")
    const [price,setPrice]=useState("")
    const [image,setImage]=useState("")
    const [description,setDescription]=useState("")

    function handleSubmit(e){
        e.preventDefault()
        if (
            name.trim()===""||category.trim()===""||price.trim()===""||
            image.trim()===""|| description.trim()===""
        ){
            alert("All fields are required")
        }
        const priceNumber=Number(price)
        if(priceNumber<=0){
            alert("Price must be a positive number ")
        }
        const newItem={
            name:name,
            category:category,
            price:price,
            available:true,
            image:image,
            description:description
        }
        // POST
        fetch("http://localhost:3000/menuItems",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(newItem)
        })
        .then(res=>{
            if(!res.ok) throw new Error("Failed to add item ")
            
            return res.json()
        })
        .then(data=>{
            onAdd(data)
            setName("")
            setCategory("")
            setPrice("")
            setImage("")
            setDescription("")
        })
    }
    return(
        <>
        <h2>Add Item</h2>
        <form onSubmit={handleSubmit}>
            <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)}></input>
            <select value={category} onChange={e=>setCategory(e.target.value)}>
                <option>Drinks</option>
                <option>Food</option>
                <option>Dessert</option>
            </select>
            <input placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)}></input>
            <input placeholder="Image URL" value={image} onChange={e=>setImage(e.target.value)}></input>
            <textarea rows={3} placeholder="Short description" value={description} onChange={e=>setDescription(e.target.value)}/>
            <button type="submit">Add Item</button>
        </form>
        </>
    )

}
export default AddItemForm