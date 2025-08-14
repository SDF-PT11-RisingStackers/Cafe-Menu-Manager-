import { useEffect, useState } from "react";
import MenuItem from "./MenuItem";
import AddItemForm from "./AddItemForm";

function MenuList(){
    const [menuItems,setMenuItems]=useState([])
    useEffect(function(){
        fetch("http://localhost:3000/menuItems")
        .then(function(res){
            if (!res.ok){
                throw new Error("Failed to fetch menu items")
            }
            return res.json()
        })
        .then(function(data){
            setMenuItems(data)

        })
    },[])
    function handleAdd(newItem){
        setMenuItems([newItem,...menuItems])
    }

    return(
        <>
            <AddItemForm onAdd={handleAdd}/>
            {menuItems.map(function(item){
                return <MenuItem key={item.id} item={item}/>
            })}
        </>
    )
}
export default MenuList