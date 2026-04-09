"use client";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#020617] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-[#2ED3A0]/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-purple-500/20 blur-[120px] rounded-full"></div>

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 relative z-10">
        <h1 className="text-2xl font-bold tracking-wide">Work Manager</h1>

        <div className="space-x-6">
          <Link href="/login">Login</Link>
          <Link href="/signup" className="bg-[#2ED3A0] text-black px-4 py-2 rounded-lg font-semibold hover:scale-105 transition">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center mt-24 px-6 relative z-10">
        <h2 className="text-5xl md:text-6xl font-bold leading-tight">
          Manage Your Tasks <br />
          <span className="text-[#2ED3A0]">Smarter & Faster</span>
        </h2>

        <p className="mt-6 text-gray-400 max-w-xl mx-auto">
          Stay organized, boost productivity and track your daily work in one powerful place.
        </p>

        
      </section>

      {/* Features */}
      <section className="mt-28 px-8 grid md:grid-cols-3 gap-8 relative z-10">

        {[
          { title: "Task Management", desc: "Easily create and manage your tasks daily." },
          { title: "Real-time Updates", desc: "Instant updates with smooth UI experience." },
          { title: "Secure Data", desc: "Your tasks are safe and protected." }
        ].map((item, i) => (
          <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:scale-105 transition backdrop-blur-xl">
            <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
            <p className="text-gray-400">{item.desc}</p>
          </div>
        ))}

      </section>


      {/* CTA */}
      <section className="mt-28 text-center pb-20">
        <h2 className="text-4xl font-bold">
          Ready to Take Control of Your Tasks?
        </h2>

        <Link href="/login" className="mt-6 inline-block bg-[#2ED3A0] text-black px-8 py-3 rounded-xl font-semibold hover:scale-105 transition">
          Get Started
        </Link>
      </section>

    </div>
  );
}