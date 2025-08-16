const Navbar = dynamic(() => import("@/src/components/Navbar"));
const Footer = dynamic(() => import("@/src/components/Footer"));
import dynamic from "next/dynamic";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="mt-[100px]">{children}</div>
      <Footer />
    </>
  );
}
