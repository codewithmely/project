"use client";
import Image from "next/image";
import Stripe from "stripe";
import { Button } from "./ui/button";
import { useCartStore } from "@/store/cart-store";

interface Props {
    product: Stripe.Product;
}

export const ProductDetail = ({product} : Props) => {
    const {items,addItem,removeItem} = useCartStore();
    const price = product.default_price as Stripe.Price;
    const  cartItem = items.find((item) => item.id === product.id);
    const quantity = cartItem ? cartItem.quantity : 0;


    const onAddItem = () => {
        addItem({
            id: product.id,
            name: product.name,
            price: price.unit_amount as number,
            imageUrl: product.images ? product.images[0] : null,
            quantity:1,
        })
    }





        return (
                    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8 mt-8 flex flex-col md:flex-row gap-8 items-center">
                        {product.images && product.images[0] && (
                            <div className="relative min-w-[320px] h-[320px] rounded-xl overflow-hidden shadow-lg flex-shrink-0">
                                <Image
                                    src={product.images[0]}
                                    alt={product.name}
                                    fill
                                    sizes="320px"
                                    className="object-cover w-full h-full rounded-xl"
                                />
                            </div>
                        )}
                        <div className="flex flex-col gap-4 flex-1 justify-center md:items-start items-center text-center md:text-left">
                            <h1 className="text-3xl font-extrabold text-pink-600 mb-2 tracking-tight">{product.name}</h1>
                            {product.description && <p className="text-gray-700 text-base mb-2">{product.description}</p>}
                            {price && price.unit_amount && (
                                <p className="text-2xl font-bold text-pink-500 mb-4">$
                                    {(price.unit_amount / 100).toFixed(2)}
                                </p>
                            )}
                            <div className="flex items-center gap-4 mt-2">
                                <Button variant="outline" className="rounded-full border-pink-400 text-pink-600 hover:bg-pink-50" onClick={() => removeItem(product.id)}>-</Button>
                                <span className="text-xl font-semibold text-gray-900">{quantity}</span>
                                <Button variant="outline" className="rounded-full border-pink-400 text-pink-600 hover:bg-pink-50" onClick={onAddItem}>+</Button>
                            </div>
                        </div>
                    </div>
        );
}