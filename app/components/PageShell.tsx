import Navbar from "@/app/components/Navbar";
import MobileHeader from "@/app/components/MobileHeader";
import BottomNav from "@/app/components/BottomNav";
import Footer from "@/app/components/Footer";

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MobileHeader />
      <Navbar />
      <main className="pb-32 md:pb-0">{children}</main>
      <Footer />
      <BottomNav />
    </>
  );
}
