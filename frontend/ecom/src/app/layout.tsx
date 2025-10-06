import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/page";
import Footer from "@/components/footer/page";
import { ToastContainer } from "react-toastify";
import { Suspense } from "react";
import Spinner from "@/components/Spinner";
import AuthProvider from "@/hooks/AuthProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jack Jewellery Shop",
  description: "Jack Jewellery Shop",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen` }
      >
          <ToastContainer 
              position="top-center"
              autoClose={2000}
              hideProgressBar={true}
              newestOnTop={false}
              closeOnClick={true}
              theme="dark"
          />
          <AuthProvider />
          <Navbar />
          <main className="flex-grow">
            <Suspense fallback={<Spinner />}>
              {children}
            </Suspense>
          </main>
          <Footer/>
      </body>
    </html>
  );
}