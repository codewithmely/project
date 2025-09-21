"use client";

import Stripe from "stripe";
import { Card, CardContent, CardTitle } from "./ui/card";
import { useEffect, useState } from "react";
import Image from "next/image";

interface Props {
  products: Stripe.Product[];
}

export const Carousel = ({ products }: Props) => {
  const [current, setCurrent] = useState<number>(0);
  const currentProduct = products[current];
  const price = currentProduct?.default_price as Stripe.Price;
  return (
  <Card className="relative overflow-hidden rounded-2xl shadow-xl border border-gray-300 bg-gradient-to-br from-[#1a1a1a] via-[#23272f] to-gray-300/10">
      {currentProduct.images && currentProduct.images[0] && (
        <div className="relative h-80 w-full group">
          <Image
            src={currentProduct.images[0]}
            alt={currentProduct.name}
            layout="fill"
            objectFit="cover"
            className="transition-transform duration-500 ease-in-out group-hover:scale-105 group-hover:brightness-90 rounded-t-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/80 to-transparent pointer-events-none rounded-t-2xl" />
        </div>
      )}
      <CardContent className="absolute inset-0 flex flex-col items-center justify-end pb-8 pt-20 px-6">
  <CardTitle className="text-3xl font-extrabold text-white mb-3 drop-shadow-lg text-center">
          {currentProduct.name}
        </CardTitle>
        {price && price.unit_amount && (
          <span className="inline-block bg-white text-[#23272f] font-semibold text-lg px-5 py-2 rounded-full shadow-lg mb-2">
            ${(price.unit_amount / 100).toFixed(2)}$
          </span>
        )}
      </CardContent>
    </Card>
  );
};
