import HomeSlider from "@/components/HomeSlider";
import CatSlider from "@/components/CatSlider";
import PopularProducts from "@/components/PopularProducts";
import Banners from "@/components/Banners";

export default function Home() {
  return (
    <>
      <HomeSlider />
      <CatSlider />
      <PopularProducts />
      <Banners />
    </>
  );
}