import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Brands from "@/components/Brands";
import Mission from "@/components/Mission";
import Reflection from "@/components/Reflection";
import Vision from "@/components/Vision";
import Exhibition from "@/components/Exhibition";
import Timeline from "@/components/Timeline";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Brands />
      <Reflection />
      <Mission />
      <Exhibition />
      <Vision />
      <Timeline />
      <Footer />
    </main>
  );
}
