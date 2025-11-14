import HeroSection from "@/components/HeroSection";
import Header from "@/components/Header";
import Services from "@/components/Services";
// import FeaturesSection from "@/components/FeaturesSection";
// import Testimonials from "@/components/Testimonials";
// import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-[100vh] max-w-[11/12] mx-auto">
      <Header />
      <HeroSection />
      <Services />
      {/* <FeaturesSection />
      <Testimonials />
      <Footer /> */}
    </main>
  );
}
