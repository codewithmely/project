"use client";
import { useCartStore } from "@/store/cart-store";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function CheckoutPage() {
    const { items, addItem, removeItem, clearCart } = useCartStore();
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

        return (
            <div className="max-w-3xl mx-auto p-6 mt-8">
                <h1 className="text-3xl font-extrabold text-pink-600 mb-6">Mon Panier</h1>
                <div className="mb-8 p-4 bg-pink-50 rounded-xl shadow flex flex-col gap-2">
                    <h2 className="text-lg font-bold text-pink-700 mb-2">À savoir pour votre commande :</h2>
                    <ul className="list-disc pl-6 text-gray-700 text-sm">
                        <li>Vérifiez bien les quantités et les produits avant de valider.</li>
                        <li>Le paiement est 100% sécurisé via Stripe.</li>
                        <li>Livraison rapide sous 48h partout en Algérie.</li>
                        <li>Contactez-nous pour toute question ou demande spéciale.</li>
                        <li>Vous pouvez modifier ou vider votre panier à tout moment.</li>
                    </ul>
                    <div className="mt-2 text-xs text-gray-500">En validant votre commande, vous acceptez nos <a href="/conditions" className="underline text-pink-600">conditions générales</a>.</div>
                </div>
                {items.length === 0 ? (
                    <div className="text-center text-gray-500">Votre panier est vide.</div>
                ) : (
                    <div className="flex flex-col gap-6">
                        {items.map((item) => (
                            <div key={item.id} className="flex items-center bg-white rounded-xl shadow p-4 gap-4">
                                {item.imageUrl && (
                                    <Image src={item.imageUrl} alt={item.name} width={80} height={80} className="rounded-lg object-cover" />
                                )}
                                <div className="flex-1">
                                    <h2 className="text-lg font-bold text-gray-900">{item.name}</h2>
                                    <p className="text-pink-500 font-semibold">${item.price.toFixed(2)}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" onClick={() => removeItem(item.id)}>-</Button>
                                    <span className="font-semibold text-gray-900">{item.quantity}</span>
                                    <Button variant="outline" onClick={() => addItem({ ...item, quantity: 1 })}>+</Button>
                                </div>
                            </div>
                        ))}
                        <div className="flex justify-between items-center mt-6 p-4 bg-pink-50 rounded-xl">
                            <span className="text-xl font-bold text-pink-600">Total :</span>
                            <span className="text-2xl font-extrabold text-pink-700">${total.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-end mt-4">
                            <Button variant="default" className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-2 rounded-lg" onClick={clearCart}>Vider le panier</Button>
                        </div>
                    </div>
                )}
            </div>
        );
}