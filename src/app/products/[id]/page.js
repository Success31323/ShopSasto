import { notFound } from "next/navigation";
import { getProductById } from "@/data/products";

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) notFound();

  return (
    <section className="container mx-auto p-6">
      <h1 className="text-2xl font-bold">{product.name}</h1>
    </section>
  );
}