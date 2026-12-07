import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductById, getRelatedProducts } from "@/data/products";
import ProductActions from "@/components/ProductAction";

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  return (
    <section className="container mx-auto p-6">
      {/* Breadcrumb */}
      <nav className="mb-4 text-sm text-gray-500">
        <Link href="/">Home</Link> / <Link href="/products">Products</Link> /{" "}
        <span className="text-black">{product.name}</span>
      </nav>

      {/* Main grid */}
      <div className="grid gap-10 md:grid-cols-2">
        <img
          src={product.image}
          alt={product.name}
          className="w-full rounded-lg border object-cover"
        />

        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-2xl font-semibold text-teal-600">Rs. {product.price}</p>
          <p className="text-sm">
            {product.stock > 0 ? `✅ ${product.stock} in stock` : "❌ Out of stock"}
          </p>
          <p className="text-gray-600">{product.description}</p>
          <hr />
          <ProductActions product={product} />
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-14">
          <h2 className="mb-4 text-xl font-bold">Related Products</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
            {related.map((p) => (
              <Link key={p.id} href={`/products/${p.id}`} className="rounded border p-3">
                <img src={p.image} alt={p.name} className="mb-2 h-32 w-full object-cover" />
                <p className="truncate text-sm">{p.name}</p>
                <p className="font-semibold">Rs. {p.price}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}