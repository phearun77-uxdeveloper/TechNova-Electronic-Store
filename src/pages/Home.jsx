import HeroBanner from "../components/home/HeroBanner";
import FeaturedProducts from "../components/home/FeaturedProducts";
import FlashSale from "../components/home/FlashSale";
import TopCategories from "../components/home/TopCategories";
import NewArrivals from "../components/home/NewArrivals";
import BestSellers from "../components/home/BestSellers";
import BrandSection from "../components/home/BrandSection";
import Testimonials from "../components/home/Testimonials";
import Newsletter from "../components/home/Newsletter";

export default function Home() {
  return (
    <>
      <HeroBanner />
      <TopCategories />
      <FeaturedProducts />
      <FlashSale />
      <NewArrivals />
      <BestSellers />
      <BrandSection />
      <Testimonials />
      <Newsletter />
    </>
  );
}
