import HomeSlider from "@/components/HomeSlider";
import CatSlider from "@/components/CatSlider";
import PopularProducts from "@/components/PopularProducts";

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