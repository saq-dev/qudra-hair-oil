import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Products from "@/components/sections/Products";
import Benefits from "@/components/sections/Benefits";
import Ingredients from "@/components/sections/Ingredients";
import HowToUse from "@/components/sections/HowToUse";
import Order from "@/components/sections/Order";
import Faq from "@/components/sections/Faq";

// Page sirf sections jorta hai. Har section ka apna component aur CSS hai.
export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <Products />
        <Benefits />
        <Ingredients />
        <HowToUse />
        <Order />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
