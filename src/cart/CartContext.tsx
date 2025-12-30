import React from "react";
import type { CartItem } from "../types/CartItem";
import type { Product } from "../types/Product";
import { cartReducer } from "./cartReducer";


type CartContextType = {
    item: CartItem[];
    addToCart: (product: Product, quantity: number) => void;
    removeFromCart: (productId: string) => void;
    clearCart: () => void;
    updateQuantity: (productId: string, quantity: number) => void;
}
export const CartContext = React.createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {

    const [items,dispatch] = React.useReducer(cartReducer, [] as CartItem[]);
    console.log("Cart Items:", items);


    return <CartContext.Provider value={{
        item: items,
        addToCart: (product: Product, quantity: number) => dispatch({type: 'ADD_TO_CART', payload: { product, quantity }}),
        updateQuantity: (productId: string, quantity: number) => dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } }),
        removeFromCart: (productId: string) => dispatch({ type: 'REMOVE_FROM_CART', payload: { productId } }),
        clearCart: () => dispatch({ type: 'REMOVE_ITEM', payload: { productId: '' } })

    }}>{children}</CartContext.Provider>
} 

