import About from "@/components/about/About";
import HeroSection from "@/components/hero/HeroSection";
import HowItWorks from "@/components/how/HowItWorks";
import Navbar from "@/components/navBar/Navbar";
import SolutionSection from "@/components/solutions/SolutionSection";
import Faq from "@/components/faq/Faq";
import Footer from "@/components/footer/Footer";


export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <About />
      <SolutionSection />
      <HowItWorks />
      <Faq />
      <Footer />
    </>
  );
}
