import ProductDetail from "@/components/ProductDetail";
import { notFound } from "next/navigation";

export default async function Page({ params }) {
  const { id } = await params;

  const res = await fetch(
    `https://homework-api.noevchanmakara.site/api/v1/products/${id}`,
  );

  if (!res.ok) return notFound();

  const data = await res.json();
  const product = data.payload;

  if (!product) return notFound();

  return (
    <div className="w-full">
      <ProductDetail product={product} />;
    </div>
  );
}
