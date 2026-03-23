import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import Header from "../components/header/Header";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["cyrillic", "latin"],
});

export const metadata: Metadata = {
  title: "LeShop | Маркетплейс для геймеров",
  description:
    "Девайсы, игры, мерч и лутбоксы в один клик. Твой любимый геймерский магазин.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={rubik.variable}>
      <body className="min-h-screen bg-[#F6F8FC] text-[#0F172A] font-sans antialiased">
        <Header />
        <main className="min-h-[calc(100vh-80px)] pt-6 pb-20">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            {children}
          </div>
        </main>
        <Footer />

        <BottomNav />
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "rgba(255, 255, 255, 0.8)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.5)",
              color: "#0F172A",
              borderRadius: "16px",
              padding: "16px",
              fontWeight: "500",
              boxShadow: "0 10px 30px -15px rgba(139, 92, 246, 0.3)",
            },
            success: {
              iconTheme: {
                primary: "#8B5CF6",
                secondary: "#fff",
              },
            },
          }}
        />
      </body>
    </html>
  );
}
