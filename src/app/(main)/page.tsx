import dynamic from "next/dynamic";
const FAQ = dynamic(() => import("../../components/FAQ"));

const Hero = dynamic(() => import("@/src/components/Hero"));
const CategoriesCards = dynamic(
  () => import("@/src/components/CategoriesCards"),
);
const SellProducts = dynamic(() => import("@/src/components/SellProducts"));
const FeaturedProducts = dynamic(
  () => import("@/src/components/FeaturedProducts"),
);
// const Brands = dynamic(() => import("@/src/components/Brands"));

export default function Home() {
  return (
    <>
      <Hero />
      <CategoriesCards />
      {/*  <SellProducts />  */}
      <FeaturedProducts />
      {/* <Brands />  */}
      {/* <FAQ /> */}
    </>
  );
}
