import Hero from "@/components/Hero";
import FeaturedCollection from "@/components/FeaturedCollection";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <FeaturedCollection />
      <Footer />
    </div>
  );
};

export default Index;
