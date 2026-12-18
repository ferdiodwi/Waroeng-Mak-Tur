import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const anton = localFont({ src: "./fonts/anton-latin-400-normal.woff2", variable: "--display" });
const inter = localFont({ src: "./fonts/inter-latin-wght-normal.woff2", weight: "100 900", variable: "--body" });

export const metadata: Metadata = {
  title: "Waroeng Mak Tur | Mie Pedas di Grujugan, Bondowoso",
  description: "Nikmati mie dengan level pedas pilihanmu di Jl. Pemandian Tasnan, Bondowoso. Buka setiap hari pukul 08.00–22.00 WIB untuk makan di tempat atau dibawa pulang.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${anton.variable} ${inter.variable} antialiased`}>
      <body>
        <a href="#main-content" className="skip-link">
          Lewati ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}
