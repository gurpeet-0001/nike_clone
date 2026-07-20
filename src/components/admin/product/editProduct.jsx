import axios from "axios";
import { useEffect, useState } from "react";
import "./editProduct.css";

export default function EditProducts() {

const [products,setProducts] = useState([]);
const [editId,setEditId] = useState(null);

const [editData,setEditData] = useState({
name:"",
price:"",
image:""
});


// FETCH PRODUCTS
async function GetProducts(){

try{

const res = await axios.get(
"http://localhost:4000/product/getall"
);

setProducts(res.data.data || res.data);

}catch(error){

alert("Error fetching products")

}

}

useEffect(()=>{
GetProducts()
},[])


// START EDIT
function startEdit(product){

setEditId(product._id);

setEditData({
name:product.name,
price:product.price,
image:product.images
})

}


// HANDLE INPUT CHANGE
function handleChange(e){

setEditData({
...editData,
[e.target.name]:e.target.value
})

}


// UPDATE PRODUCT
async function updateProduct(id){

try{

await axios.put(
`http://localhost:4000/product/${id}/update`,
{
...editData,
price:Number(editData.price)
}
)

setEditId(null)

GetProducts()

}catch(err){

alert("Update failed")

}

}


// DELETE PRODUCT
async function deleteProduct(id){

try{

await axios.delete(
`http://localhost:4000/product/${id}/delete`
)

GetProducts()

}catch(err){

alert("Delete failed")

}

}

return(

<div className="product-page">

<div className="product-table">

<h2>Manage Products</h2>

<table>

<thead>

<tr>
<th>ID</th>
<th>Image</th>
<th>Product Name</th>
<th>Price</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{products.map((item)=>(

<tr key={item._id}>

<td>{item._id}</td>


{/* IMAGE */}
<td>

{item.images ? (

<img
src={item.images}
alt={item.name}
className="product-img"
/>

):( 

<span>No Image</span>

)}

</td>


<td>

{editId===item._id ? (

<input
name="name"
value={editData.name}
onChange={handleChange}
/>

):(item.name)}

</td>


<td>

{editId===item._id ? (

<input
name="price"
value={editData.price}
onChange={handleChange}
/>

):(item.price)}

</td>


<td>

{editId===item._id ? (

<button
className="save-btn"
onClick={()=>updateProduct(item._id)}
>
Save
</button>

):( 

<button
className="edit-btn"
onClick={()=>startEdit(item)}
>
Edit
</button>

)}

<button
className="delete-btn"
onClick={()=>deleteProduct(item._id)}
>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

)

}