"use client";

import UserContext from "@/app/api/context/userContext";
import Link from "next/link";
import { useContext, useState } from "react";
import { toast } from "react-toastify";
import { logout } from "@/services/userService";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const context = useContext(UserContext);
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  async function doLogout() {
    try {
      await logout();
      context.setUser(undefined)

      toast.success("Logout success", {
        position: 'top-center'
      })
      router.push("/login")
      context.setUser(undefined)
    } catch (error) {
      console.log(error);
      toast.error(
        error?.response?.data?.message || "Logout failed",
        {
          position: "top-center",
        }
      );
    }
  }

  return (
    <nav className="bg-[#020617]/80 backdrop-blur-xl border-b border-white/10 text-white px-6 py-3 flex flex-col md:flex-row md:items-center justify-between sticky top-0 z-50">

      {/* LEFT */}
      <div className="flex items-center justify-between w-full md:w-auto">

        {/* Logo */}
        <div className="text-2xl font-bold tracking-wide text-[#2ED3A0]">
          <Link href="/">TaskFlow</Link>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden p-2 rounded-lg border border-white/10 hover:bg-white/10 transition"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* CENTER LINKS */}
      {context?.user && (
        <div className={`${isMobileMenuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row items-center gap-6 text-sm font-medium mt-4 md:mt-0`}>

          <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#2ED3A0] transition">
            Home
          </Link>

          <Link href="/add-task" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#2ED3A0] transition">
            Add Task
          </Link>

          <Link href="/tasks" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#2ED3A0] transition">
            Show Tasks
          </Link>

        </div>
      )}

      {/* RIGHT SIDE */}
      {context?.user ? (
        <div className={`${isMobileMenuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row items-center gap-4 mt-4 md:mt-0`}>

          {/* User Name */}
          <Link
            href="/profile/user"
            onClick={() => setIsMobileMenuOpen(false)}
            className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition text-sm"
          >
            👤 {context.user?.name
              ? context.user.name.charAt(0).toUpperCase() + context.user.name.slice(1)
              : "User"}
          </Link>

          {/* Logout */}
          <button
            onClick={() => { setIsMobileMenuOpen(false); doLogout(); }}
            className="px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white transition"
          >
            Logout
          </button>

        </div>
      ) : (
        <div className={`${isMobileMenuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row items-center gap-4 mt-4 md:mt-0`}>

          <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#2ED3A0] transition">
            Login
          </Link>

          <Link
            href="/signup"
            onClick={() => setIsMobileMenuOpen(false)}
            className="bg-[#2ED3A0] text-black px-4 py-1.5 rounded-lg font-semibold hover:scale-105 transition"
          >
            Signup
          </Link>

        </div>
      )}

    </nav>
  );
};

export default Navbar;