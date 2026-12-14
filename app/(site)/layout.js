import Navbar from "@/components/website/Navbar";
import Footer from "@/components/website/Footer";

export default function SiteLayout({ children }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
