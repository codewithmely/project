"use client";
import Link from "next/link";
import { useCartStore } from "@/store/cart-store";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";

export const Navbar = () => {
  const { items } = useCartStore();
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  return (
  <nav className="sticky top-0 z-50 bg-white shadow-lg border-b border-pink-200">
    <div className="container mx-auto flex items-center px-6 py-4">
  <Link href="/" className="text-gray-900 font-extrabold text-2xl tracking-wide hover:text-pink-600 transition mr-8">Yess</Link>
      <div className="flex space-x-4">
        <Link href="/" className="text-gray-900 font-semibold bg-white hover:bg-pink-100 hover:text-pink-600 px-5 py-2 rounded-lg transition shadow">Home</Link>
        <Link href="/products" className="text-gray-900 font-semibold bg-white hover:bg-pink-100 hover:text-pink-600 px-5 py-2 rounded-lg transition shadow">Product</Link>
   <Link href="/checkout" className="relative flex items-center gap-2 text-gray-900 font-semibold bg-white hover:bg-pink-100 hover:text-pink-600 px-5 py-2 rounded-lg transition shadow">
     <ShoppingCartIcon className="h-5 w-5" />
     {cartCount > 0 && (
       <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs font-bold rounded-full px-2 py-0.5 shadow">{cartCount}</span>
     )}
     Panier
   </Link>


      </div>
    </div>
  </nav>
  );
};
