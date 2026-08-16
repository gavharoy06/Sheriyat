import BottomNav from "./components/BottomNav";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import MobileHeader from "./components/MobileHeader";
import Navbar from "./components/Navbar";


export default function Home() {
  return (
    <>
      <MobileHeader />
      <Navbar />
      <main>
        <Hero />
      </main>
      <Footer />
      <BottomNav />
    </>
  );
}
