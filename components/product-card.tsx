import Link from "next/link";
import Stripe from "stripe";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import Image from "next/image";
import { Button } from "./ui/button";

interface Props {
  product: Stripe.Product;
}

export const ProductCard = ({ product }: Props) => {
  const price = product.default_price as Stripe.Price;

  return (
    <Link href={`/products/${product.id}`} className="block h-full">
      <Card className="group bg-white border rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 py-0 h-full flex flex-col gap-0 hover:scale-[1.03]">
        {product.images && product.images[0] && (
          <div className="relative h-48 w-full rounded-t-xl overflow-hidden group">
            <Image
              src={product.images[0]}
              alt={product.name}
              layout="fill"
              objectFit="cover"
              className="transition-transform duration-500 ease-in-out group-hover:scale-105 group-hover:brightness-90 rounded-t-2xl"
            />
          </div>
        )}
        <CardHeader className="p-5">
          <CardTitle className="text-2xl font-bold text-gray-900">
            {product.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5 flex-grow flex flex-col justify-between">
          {product.description && (
            <p className="text-gray-700 text-base mb-3">{product.description}</p>
          )}
          {price && price.unit_amount && (
            <p className="text-xl font-semibold text-gray-900 mb-2">
              $ {(price.unit_amount / 100).toFixed(2)}
            </p>
          )}
          <Button className="mt-4 bg-gradient-to-r from-black to-gray-800 text-white rounded-lg shadow hover:from-gray-900 hover:to-black transition-all duration-300">
            View Details
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
}
