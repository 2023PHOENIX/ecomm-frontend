import { use } from "react";
import type { Product } from "../types/Product";
import { productPromise } from "./productResource";
import useCart from "../cart/useCart";

export function Product() {
  const products: Product[] = use(productPromise);
  const {addToCart} = useCart();

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="mb-10 flex items-end justify-between border-b border-gray-200 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight italic">The Collection</h1>
            <p className="mt-2 text-gray-500 uppercase text-xs tracking-widest font-semibold">Premium curated Goods</p>
          </div>
          <span className="text-sm font-medium text-gray-400 font-mono">{products.length} Units</span>
        </div>

        {/* FIX: Use "grid" instead of "flex". 
            This ensures columns are forced: 1 on mobile, 2 on small, 3 on large, 4 on XL 
        */}
        <div className="grid grid-cols-1 gap-y-12 gap-x-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <div key={product.id.toString()} className="group relative flex flex-col bg-white rounded-2xl p-3 shadow-sm hover:shadow-xl transition-all duration-500">
              

              {/* Product Info */}
              <div className="mt-6 flex flex-col flex-grow px-2 pb-2">
                <div className="flex flex-col gap-1">
                  <p className="text-[10px] font-black uppercase tracking-tighter text-indigo-600">
                    {product.category}
                  </p>
                  <h3 className="text-sm font-bold text-gray-900 line-clamp-1">
                    {product.name}
                  </h3>
                </div>
                
                <p className="mt-3 text-[13px] leading-relaxed text-gray-500 line-clamp-2 min-h-[40px]">
                  {product.description}
                </p>

                {/* Price & Action */}
                <div className="mt-6 flex items-center justify-between">
                  <p className="text-lg font-black text-gray-900">
                    ₹{product.price.toLocaleString()}
                  </p>
                  
                  <button 
                    className="bg-gray-900 text-white p-2.5 rounded-full hover:bg-indigo-600 transition-all duration-300 active:scale-90 shadow-lg"
                    onClick={() => addToCart(product,1)}
                    title="Add to Bag"
                  >
                    {/* Minimalist Plus Icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>   
      </div>
    </div>
  );
}