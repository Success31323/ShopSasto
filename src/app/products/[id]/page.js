import { notFound } from "next/navigation";
import { getProductById } from "@/data/products";

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) notFound();

    return (
    <section className="container mx-auto p-6">
      <div className="grid gap-10 md:grid-cols-2">
        <img
          src={product.image}
          alt={product.name}
          className="w-40% h-50% rounded-lg border object-contain p-6"
        />
      </div>
    </section>
  );
}