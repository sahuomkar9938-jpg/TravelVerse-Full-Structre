import Navbar from "../components/common/Navbar";
import HeroBookingSection from "../components/home/HeroBookingSection";
import OffersSection from "../components/home/OffersSection";
import PopularDestinations from "../components/home/PopularDestinations";
import FeaturedHotels from "../components/home/FeaturedHotels";
import TrendingPackages from "../components/home/TrendingPackages";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Testimonials from "../components/home/Testimonials";
import Newsletter from "../components/home/Newsletter";
import Footer from "../components/common/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <HeroBookingSection />
      <OffersSection />
      <PopularDestinations />
      <FeaturedHotels />
      <TrendingPackages />
      <WhyChooseUs />
      <Testimonials />
      <Newsletter />
      <Footer />
    </>
  );
}

export default Home;