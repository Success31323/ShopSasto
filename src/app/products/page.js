import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import SortByMenu from "@/components/SortByMenu";
import { getAllProducts } from "@/data/products";

export default function ProductsPage() {
  const products = getAllProducts();

  return (
    <section className="container mx-auto flex gap-4 p-6">
      <div className="w-[25%]">
        <Sidebar />
      </div>

      <div className="w-[75%]">
        <div className="flex h-[50px] items-center justify-between rounded-md bg-gray-100 px-4">
          <span className="text-[15px] font-[600] text-gray-700">
            There are {products.length} products.
          </span>
          <SortByMenu />
        </div>

        <div className="grid grid-cols-2 gap-5 py-5 md:grid-cols-3 lg:grid-cols-4">
                    {products.map((product) => (
            <div
              key={product.id}
              className="flex flex-col rounded-lg border bg-white p-3 transition duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <Link href={`/products/${product.id}`} className="flex-1">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-40 w-full object-contain"
                />
                <p className="mt-2 text-xs text-gray-500">{product.brand}</p>
                <h3 className="text-sm font-semibold">{product.name}</h3>
                <div className="mt-1 flex items-center gap-2">
                  <span className="font-bold text-teal-600">${product.price}</span>
                  <span className="text-xs text-gray-400 line-through">
                    ${product.oldPrice}
                  </span>
                </div>
              </Link>

              <button
                disabled={product.stock === 0}
                className="mt-3 w-full rounded bg-black py-2 text-sm font-medium text-white transition duration-200 hover:bg-primary hover:shadow-md active:scale-95 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:hover:brightness-100 disabled:hover:shadow-none"
>
                {product.stock === 0 ? "Out of stock" : "Add to Cart"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}