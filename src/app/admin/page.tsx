"use client"

import { useState } from "react"

export default function Admin(){

 const [name,setName] = useState("")
 const [price,setPrice] = useState("")
 const [image,setImage] = useState("")

 const addProduct = async () => {

  await fetch("/api/products/add",{
   method:"POST",
   body:JSON.stringify({
    name,
    price:Number(price),
    image
   })
  })

  alert("Product Added")
 }

 return(

  <div className="p-10">

   <h1 className="text-2xl mb-6">
    Admin Panel
   </h1>

   <input
    placeholder="Product Name"
    className="border p-2 block mb-3"
    onChange={(e)=>setName(e.target.value)}
   />

   <input
    placeholder="Price"
    className="border p-2 block mb-3"
    onChange={(e)=>setPrice(e.target.value)}
   />

   <input
    placeholder="Image URL"
    className="border p-2 block mb-3"
    onChange={(e)=>setImage(e.target.value)}
   />

   <button
    onClick={addProduct}
    className="bg-black text-white px-4 py-2"
   >
    Add Product
   </button>

  </div>

 )
}