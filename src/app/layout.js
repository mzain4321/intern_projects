import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
title: 'Next.js Internship Project',
  description: 'Server-Side Rendered Next.js App with Tailwind',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <header className="bg-gray-800 text-white p-4 text-center">
          <h2 className="text-2xl font-bold">My Next.js App</h2>
        </header>

        <main className="container mx-auto p-6">{children}</main>

       
      </body>
    </html>
  );
}
