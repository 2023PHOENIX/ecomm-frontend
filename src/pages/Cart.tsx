import { Link } from "react-router-dom";
import useCart from "../cart/useCart"; // Assuming this is your hook path

export function Cart() {
    const { item, removeFromCart, updateQuantity } = useCart();


    const updateCartItem = (productId: string, quantity: number, change: number) => {
        console.log("Updating cart item:", productId, quantity, change);
        if (quantity + change <= 0) {
            removeFromCart(productId);
            return;
        } else {
            updateQuantity(productId, quantity + change);
        }
    }

    const subTotalForCart = () => {
        return item.reduce((total,cartItem) => total + (cartItem.product.price * cartItem.quantity),0);
    }
    if (item.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="bg-gray-100 p-6 rounded-full mb-4">
                    <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Your bag is empty</h2>
                <p className="text-gray-500 mt-2">Looks like you haven't added anything yet.</p>
                <Link to="/" className="mt-6 bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-all">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-black text-gray-900 mb-10 tracking-tighter italic">SHOPPING BAG</h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* --- LEFT SIDE: Items List --- */}
                <div className="lg:col-span-8 space-y-8">
                    {item.map((item) => (
                        <div key={item.id} className="flex gap-6 pb-8 border-b border-gray-100 group">
                            {/* Product Image */}
                            <div className="h-32 w-32 flex-shrink-0 overflow-hidden rounded-xl bg-gray-100 border">
                                <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                            </div>

                            {/* Product Info */}
                            <div className="flex flex-1 flex-col justify-between">
                                <div>
                                    <div className="flex justify-between text-base font-bold text-gray-900">
                                        <h3>{item.product.name}</h3>
                                        <p className="ml-4 font-black">₹{(item?.product.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                    <p className="mt-1 text-xs text-indigo-600 font-bold uppercase tracking-wider">{item.category}</p>
                                </div>

                                <div className="flex items-center justify-between text-sm mt-4">
                                    {/* Quantity Controller */}
                                    <div className="flex items-center border border-gray-200 rounded-lg">
                                        <button
                                            onClick={() => updateCartItem(item.product.id, item.quantity, -1)}
                                            className="px-3 py-1 hover:bg-gray-100 text-gray-600"
                                        >-</button>
                                        <span className="px-3 py-1 font-mono font-bold">{item.quantity}</span>
                                        <button
                                            onClick={() => updateCartItem(item.product.id, item.quantity, 1)}
                                            className="px-3 py-1 hover:bg-gray-100 text-gray-600"
                                        >+</button>
                                    </div>

                                    <button
                                        onClick={() => removeFromCart(item.product.id)}
                                        className="text-red-500 font-bold text-xs uppercase hover:underline"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* --- RIGHT SIDE: Order Summary --- */}
                <div className="lg:col-span-4">
                    <div className="bg-gray-50 rounded-3xl p-8 sticky top-24 border border-gray-100">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

                        <div className="space-y-4">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>₹{subTotalForCart()}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span className="text-green-600 font-bold uppercase text-xs">Free</span>
                            </div>
                            <div className="border-t border-gray-200 pt-4 flex justify-between text-xl font-black text-gray-900">
                                <span>Total</span>
                                <span>₹{subTotalForCart()}</span>
                            </div>
                        </div>

                        <button className="w-full mt-8 bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-indigo-600 transition-all shadow-xl active:scale-95 uppercase tracking-widest text-xs">
                            Proceed to Checkout
                        </button>

                        <p className="mt-4 text-center text-xs text-gray-400">
                            Secure Checkout • 30 Day Returns
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}