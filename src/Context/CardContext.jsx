
import { createContext, useContext, useState } from "react";
 const CartContext= createContext();

 export const CartProvider =({children})=>{
    const [cart, setCart]= useState([]);

    const addToCart=(proucts)=>{
        const exists = cart.find(item => item.id=== productCart.id);
        if(exists){
            const updateCart = cart.map(item=>
                item.id === productCart.id ? {...item, qty:item.qty+1}:item
            );
            setCart(updateCart)
        }
        else{
            setCart([...cart, {...proucts, qty:1}])
        }
    }

    const removeFormCart= ()=>{
        setCart(cart.filter(item=>item.id!== id))
    }

    const clearCart =()=>{
        setCart([ ])

    }

    return(
        <CartContext.Provider value={""}>
            {children}
        </CartContext.Provider>
    );
 };

 export const useCart =()=> useContext(CartContext);