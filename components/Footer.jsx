import Link from "next/link";

const Footer = () => {
  return (
  <footer className="bg-[#020617] border-t border-white/10 mt-10 relative overflow-hidden">

    {/* Glow Effect */}
    <div className="absolute bottom-[-100px] left-[-100px] w-[250px] h-[250px] bg-[#2ED3A0]/20 blur-[120px] rounded-full"></div>

    <div className="relative z-10 text-center px-6 py-8">

      

      {/* Description */}
      <p className="text-gray-400 text-sm mt-3 max-w-md mx-auto">
        Manage your daily tasks efficiently and boost your productivity with ease.
      </p>

     

      

      {/* Copyright */}
      <p className="text-gray-500 text-xs">
        © {new Date().getFullYear()} TaskFlow. All rights reserved.
      </p>

    </div>
  </footer>
);
};

export default Footer;