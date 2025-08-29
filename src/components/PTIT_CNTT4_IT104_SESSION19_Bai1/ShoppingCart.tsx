import React, { useMemo } from 'react'
const cartItems=[
    {id:1,name:'san pham a',price:10000,quantity:2},
    {id:2,name:'san pham b',price:20000,quantity:1},
]
export default function ShoppingCart() {
    const totalPrice = useMemo(()=>{
        return cartItems.reduce((sum,item)=>sum+item.price*item.quantity,0)
    },[cartItems])
  return (
    <div style={{padding:'20px'}}>
      <h2>Gio hang</h2>
      <ul>
        {cartItems.map((item)=>(
            <li key={item.id}>
                {item.name}- Gia:{item.price.toLocaleString()}dong - SL:{item.quantity}
            </li>
        ))}
        <h3>Tong don hang :{totalPrice.toLocaleString()}VND</h3>
      </ul>
    </div>
  )
}
