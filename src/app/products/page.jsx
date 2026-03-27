import { ArrowUpRight,  Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";


export default async function ProductsPage() {
  const res = await fetch(
    "https://homework-api.noevchanmakara.site/api/v1/products",
  );
  const product = await res.json();
  const products = await product.payload;
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">List of All Products</h1>
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <div
          key={product.productId}
          className="sm:w-[280px] group flex flex-col rounded-2xl border border-gray-200 overflow-hidden shadow-md bg-white"
        >
          <div className="relative w-full h-[250px] bg-[#1a1f2e]">
            <Image
              src={"/images/earphone.avif"}
              alt={product.name}
              fill
              className="object-cover opacity-90"
            />
            <span className="absolute top-3 left-3  text-white text-xs font-bold px-2 py-1 rounded-md">
              NEW
            </span>
            <div className="absolute top-10 left-3 flex items-center gap-1 bg-white text-black text-xs font-semibold px-2 py-1 rounded-full shadow">
              <Star size={12} className="fill-yellow-400 text-yellow-400" />
              4.9
            </div>
          </div>

          <div className="flex flex-col gap-2 p-4 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold text-blue-600 uppercase tracking-widest">
                  Flagship Series
                </p>
                <h2 className="text-base font-bold text-gray-900 leading-tight">
                  {product.name}
                </h2>
              </div>
              <p className="text-lg font-bold text-gray-900 whitespace-nowrap">
                ${product.price}
              </p>
            </div>

            <p className="text-sm text-gray-500 leading-snug line-clamp-2">
              {product.description}
            </p>
            <Link href={`/products/${product.productId}`}>
              <div>
                <button className="w-full rounded-xl bg-[#0b0e2e] text-white hover:cursor-pointer  h-10 border border-solid-1 flex justify-center items-center">
                  View Product
                  <ArrowUpRight />
                </button>
              </div>
            </Link>
          </div>
        </div>
      ))}
    </div>
    </div>
  );
}
