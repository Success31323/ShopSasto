import Sidebar from "@/components/Sidebar";
import SortByMenu from "@/components/SortByMenu";

export default function ProductsPage() {
  return (
    <section className="container mx-auto flex gap-4 p-6">
      <div className="w-[25%]">
        <Sidebar />
      </div>

      <div className="w-[75%]">
        <div className="flex h-[50px] items-center justify-between rounded-md bg-gray-100 px-4">
          <span className="text-[15px] font-[600] text-gray-700">
            There are 25 products.
          </span>
          <SortByMenu />
        </div>
      </div>
    </section>
  );
}