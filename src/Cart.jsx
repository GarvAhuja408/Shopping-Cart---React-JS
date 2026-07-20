import { useState } from "react";
import "./Cart.css";

export default function Cart(){

    let products = [
        {id:1,name:"Laptop",price:5000},
        {id:2,name:"Mobile",price:8000},
        {id:3,name:"Computer",price:6000}
    ]

    let[cart,setCart]=useState([]);
    let[total,setTotal]=useState(0);


    function addToCart(product){
        setCart([...cart,product]);
        setTotal(total + product.price);
    }

    function removeFromCart(item,id){
        let updated = cart.filter( (item,i)=> i!=id);
        setCart(updated);
        setTotal(total-item.price);
    }

    return(
        <div className="page">
            <h3 className="heading">Product</h3>

            {products.map( (product)=>(
                <div className="po" key={product.id}>
                    <p>{product.name}-{product.price}</p>
                    <button onClick={ ()=>addToCart(product)}>Add to cart</button>
                </div>
            ))}

            <hr></hr>

            <h3 className="heading">Cart</h3>

            {cart.length == 0 ? ( <p>"Cart is empty" </p>) : (

            cart.map( (item,id)=>(
                <div className="ca" key={id}>
                    <p>{item.name}-{item.price}</p>
                    <button onClick={()=>removeFromCart(item,id)}>Remove</button>
                </div>

                
            )))}

            <h3>Total:{total}</h3>
            
        </div>
    )
}