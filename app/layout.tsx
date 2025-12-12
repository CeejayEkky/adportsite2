import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import RespNav from "@/components/Home/Navbar/RespNav";
import Footer from "@/components/Home/Footer/Footer";
import GetUp from "@/components/Helper/GetUp";

const font = Inter({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ["latin"]
})

export const metadata: Metadata = {
  title: "Portfolio of Ceejay | Nextjs and more",
  description: "Portfolio built by yours truly",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${font.className} antialiased bg-[#0d1f0f]`}
      >
        <RespNav/>
        {children} 
        <Footer/>
        <GetUp/>
      </body>
    </html>
  );
}
