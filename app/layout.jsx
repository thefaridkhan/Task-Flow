"use client";

import "./globals.css";
import React from 'react';
import UserProvider from './api/context/userProvider';
import { ToastContainer } from 'react-toastify';
import { usePathname } from "next/navigation";

import Navbar from "../components/Navebar";
import Footer from "../components/Footer";

export default function RootLayout({ children }) {
  const pathname = usePathname(); // 👈 current route

  return (
    <html lang="en">
      <body className="bg-[#020617] text-white">
        <UserProvider>
          <ToastContainer />

          {/* 👇 Home page pe hide */}
          {pathname !== "/" && <Navbar />}

         <main className="min-h-[calc(100vh-120px)]">
          {children}
        </main>

          {/* 👇 Home page pe hide */}
          {pathname !== "/" && <Footer />}
          
        </UserProvider>
      </body>
    </html>
  );
}