import type { CartItem } from "../types/CartItem";
import type { Product } from "../types/Product";

type CartAction =
    | { type: 'ADD_TO_CART'; payload: { product: Product, quantity: number } }
    | { type: 'REMOVE_FROM_CART'; payload: { productId: string } }
    | { type: 'UPDATE_QUANTITY'; payload: { productId: string, quantity: number } }
    | { type: 'REMOVE_ITEM'; payload: { productId: string } };


export function cartReducer(state: CartItem[], action: CartAction): CartItem[] {

    switch (action.type) {
        case 'ADD_TO_CART':
            console.log("Adding to cart", action.payload);
            // first we need to findout if the item is already in the cart
            const existing = state.find(item => item.product.id == action.payload.product.id);
            if (existing) {
                // if it is already in the cart, we need to update the quantity
                console.log("Updated Cart State:", state);
                return state.map(item => item.product.id === action.payload.product.id ?
                    { ...item, quantity: item.quantity + action.payload.quantity } :
                    item
                );
            } else {
                console.log("Updated Cart State: not existing", state);
                return [...state, { product: action.payload.product, quantity: action.payload.quantity }];
            }
        case 'UPDATE_QUANTITY':
            return state.map(item => item.product.id === action.payload.productId ?
                { ...item, quantity: action.payload.quantity } :
                item
            );
        case 'REMOVE_FROM_CART':
            return state.filter(item => item.product.id !== action.payload.productId);
        case 'REMOVE_ITEM':
            return [];
        default:
            return state;

    }
}