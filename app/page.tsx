import Image from "next/image";
import styles from "./page.module.css";
import { stripe } from "@/lib/stripe";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Carousel } from "@/components/carousel";

export default async function Home() {
  const products = await stripe.products.list({
    expand: ["data.default_price"],
    limit: 5,
  });

  console.log(products);
  return (
    <div className="bg-pink-50 min-h-screen">
      <section className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-12 py-16 animate-fadeIn">
        <div className="flex-1 flex flex-col gap-8">
          <h1 className="text-5xl md:text-6xl font-extrabold text-pink-500 mb-4 tracking-wide drop-shadow-md">
            Bienvenue sur Mely
          </h1>
          <p className="text-xl text-pink-600 mb-6 max-w-lg leading-relaxed">
            Découvrez les dernières nouveautés, profitez des meilleurs prix et d'une livraison rapide partout en Algérie !
          </p>
          <ul className="list-disc pl-8 text-pink-600 text-lg space-y-2 max-w-md">
            <li className="hover:text-pink-400 transition">Produits tendance et de qualité</li>
            <li className="hover:text-pink-400 transition">Paiement sécurisé via Stripe</li>
            <li className="hover:text-pink-400 transition">Livraison sous 48h</li>
            <li className="hover:text-pink-400 transition">Support client réactif</li>
          </ul>
          <Button asChild variant="default" className="bg-pink-400 hover:bg-pink-500 text-white px-8 py-4 rounded-2xl text-xl font-semibold w-fit shadow-lg transition-transform transform hover:scale-105">
            <Link href="/products">Voir tous les produits</Link>
          </Button>
        </div>
        <div className="flex-1 flex justify-center animate-slideInRight">
          <Image
            alt="Banner Image"
            width={450}
            height={450}
            src={products.data[0].images[0]}
            className="rounded-3xl shadow-2xl object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
      </section>
      <section className="container mx-auto mt-16 p-8 bg-pink-100 rounded-xl shadow-lg animate-fadeIn delay-200">
        <h2 className="text-4xl font-extrabold text-pink-600 mb-6 text-center tracking-wide drop-shadow-md">
          Nos produits phares
        </h2>
        <p className="text-center text-pink-500 mb-8 max-w-xl mx-auto">
          Découvrez nos produits les plus populaires, sélectionnés spécialement pour vous.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.data.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-pink-300 transition-shadow duration-300">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-64 h-64 object-cover rounded-xl mb-4 hover:scale-105 transition-transform duration-300"
              />
              <h3 className="text-xl font-semibold text-pink-600 mb-2">{product.name}</h3>
              <p className="text-pink-500 font-medium">{product.description || "Produit de qualité"}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container mx-auto mt-20 mb-16 grid grid-cols-1 md:grid-cols-3 gap-12 animate-fadeIn delay-400">
        <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-pink-300 transition-shadow duration-300">
          <span className="text-pink-400 text-4xl font-bold mb-4 animate-bounce">🚚</span>
          <h3 className="font-bold text-xl mb-3 text-pink-600">Livraison Express</h3>
          <p className="text-pink-500 max-w-xs">
            Recevez vos commandes en 48h partout en Algérie.
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-pink-300 transition-shadow duration-300">
          <span className="text-pink-400 text-4xl font-bold mb-4 animate-bounce">🔒</span>
          <h3 className="font-bold text-xl mb-3 text-pink-600">Paiement Sécurisé</h3>
          <p className="text-pink-500 max-w-xs">
            Payez en toute confiance grâce à Stripe.
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-pink-300 transition-shadow duration-300">
          <span className="text-pink-400 text-4xl font-bold mb-4 animate-bounce">💬</span>
          <h3 className="font-bold text-xl mb-3 text-pink-600">Support Client</h3>
          <p className="text-pink-500 max-w-xs">
            Notre équipe est disponible pour répondre à toutes vos questions.
          </p>
        </div>
      </section>
      <footer className="bg-white border-t border-pink-200 mt-20 py-10">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6 px-8">
          <div className="text-pink-600 font-extrabold text-2xl tracking-wide drop-shadow-sm">
            Mely © {new Date().getFullYear()}
          </div>
          <div className="flex gap-8 text-pink-500 text-base">
            <a href="/contact" className="hover:text-pink-400 transition">Contact</a>
            <a href="/conditions" className="hover:text-pink-400 transition">Conditions</a>
            <a href="https://instagram.com" target="_blank" rel="noopener" className="hover:text-pink-400 transition">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
