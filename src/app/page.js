import HomeSlider from "@/components/HomeSlider";
import CatSlider from "@/components/CatSlider";
import PopularProducts from "@/components/PopularProducts";
import Banners from "@/components/Banners";
import ProductRow from "@/components/ProductRow";

export default function Home() {
  return (
    <>
      <HomeSlider />
      <CatSlider />
      <PopularProducts />
      <Banners />
      <ProductRow titile="Latest Products"/>
      <ProductRow titile="Featured Prodcuts"/>
    </>
  );
}