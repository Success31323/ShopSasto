import { notFound } from "next/navigation";
import { getProductById } from "@/data/products";
import ProductActions from "@/components/ProductActions";
import Stars from "@/components/Stars";

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) notFound();

  const images = product.images ?? [product.image];
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <section className="container mx-auto p-6">
      <div className="grid gap-10 md:grid-cols-[2fr_3fr]">

        <div className="space-y-4">
          <h1 className="text-2xl font-bold text-gray-700">{product.name}</h1>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="text-gray-500">
              Brand: <span className="font-medium text-black">{product.brand}</span>
            </span>
            <Stars rating={product.rating} />
            <span className="text-gray-500">Review ({product.reviews ?? 0})</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-2xl font-bold text-red-600">${product.price}</span>
            {product.oldPrice && (
              <span className="text-lg font-semibold text-gray-400 line-through">
                ${product.oldPrice}
              </span>
            )}
            <span className="text-sm text-gray-500">
              Available In Stock:{" "}
              <span className="font-semibold text-green-600">
                {product.stock > 0 ? `${product.stock.toLocaleString()} Items` : "Out of stock"}
              </span>
            </span>
          </div>

          <p className="text-sm leading-6 text-gray-600">
            {product.description ?? "No description available yet."}
          </p>

          <ProductActions product={product} />
        </div>
      </div>
    </section>
  );
}