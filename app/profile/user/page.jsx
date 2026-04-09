"use client";

import { useContext } from "react";
import UserContext from "@/app/api/context/userContext";
import Link from "next/link";

export default function Profile() {
  const { user } = useContext(UserContext);

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center px-4">

      {/* Card */}
      <div className="w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 text-center shadow-xl">

        {/* Avatar */}
        <div className="w-20 h-20 mx-auto rounded-full bg-[#2ED3A0]/20 flex items-center justify-center text-2xl font-bold text-[#2ED3A0] mb-4">
          {user?.name?.charAt(0)?.toUpperCase() || "U"}
        </div>

        {/* Name */}
        <h2 className="text-2xl font-semibold text-white">
          {user?.name || "User"}
        </h2>

        {/* Email */}
        <p className="text-gray-400 mt-2">
          {user?.email || "No Email"}
        </p>

        {/* Divider */}
        <div className="h-[1px] bg-white/10 my-6"></div>

        {/* Button */}
        <Link href="/add-task">
          <button className="w-full py-3 rounded-xl bg-[#2ED3A0] text-black font-semibold hover:scale-[1.03] transition">
            + Add New Task
          </button>
        </Link>

      </div>
    </div>
  );
}