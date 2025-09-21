"use client";
import Stripe from "stripe";
import { ProductCard } from "./product-card";
import { useState } from "react";

interface Props {
  products: Stripe.Product[];
}

export const ProductList = ({ products }: Props) => {

  const [searchTerm , setSearchTerm] = useState<string>("")

  const filterdProduct = products.filter((product) => {
    const term = searchTerm.toLowerCase()
    const nameMatch = product.name.toLowerCase().includes(term)
    const descriptionMatch = product.description ? product.description.toLowerCase().includes(term) : false;


    return nameMatch || descriptionMatch ;

    

  })
  return (
    <div className="w-full">
      <div className="mb-6">
        <input 
         type="text"
         value={searchTerm}
         onChange={(e) => setSearchTerm(e.target.value)}
         placeholder="Search Products..."
         className="w-full p-3 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-300" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filterdProduct.map((product, key) => (
          <div key={key} className="flex justify-center items-center">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};
