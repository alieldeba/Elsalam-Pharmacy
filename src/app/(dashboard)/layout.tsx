import type { Metadata } from "next";
import { Cairo } from "next/font/google";
const Navbar = dynamic(() => import("@/src/components/Navbar"));
const Footer = dynamic(() => import("@/src/components/Footer"));
import dynamic from "next/dynamic";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <div className="mt-[100px]">{children}</div>
      <Footer />
    </>
  );
}
