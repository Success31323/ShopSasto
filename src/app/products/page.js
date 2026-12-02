import Sidebar from "@/components/Sidebar";

export default function ProductsPage() {
  return (
    <section className="py-5 bg-white">
      <div className="container flex gap-4">
        <div className="w-[25%]">
          <Sidebar />
        </div>
        <div className="w-[75%]">
          {/* right content */}
        </div>
      </div>
    </section>
  );
}