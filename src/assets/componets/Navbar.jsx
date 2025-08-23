// src/components/Navbar.jsx
import { useState } from "react";
import { Menu, X } from "lucide-react"; // icons

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-purple-800 text-yellow-400 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="text-2xl font-bold">Jorbo!</div>

          {/* Links Desktop */}
          <div className="hidden md:flex space-x-6">
            <a href="#" className="hover:text-gray-200">Home</a>
            <a href="#" className="hover:text-gray-200">About</a>
            <a href="#" className="hover:text-gray-200">Services</a>
            <a href="#" className="hover:text-gray-200">Contact</a>
          </div>

          {/* Botón Hamburguesa Mobile */}
          <div className="md:hidden">
            <button onClick={() => setOpen(!open)}>
              {open ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú Mobile */}
      {open && (
        <div className="md:hidden bg-purple-200 text-black px-4 pb-4 space-y-2">
          <a href="#" className="block hover:text-blue-800">Home</a>
          <a href="#" className="block hover:text-blue-800">About</a>
          <a href="#" className="block hover:text-blue-800">Services</a>
          <a href="#" className="block hover:text-blue-800">Contact</a>
        </div>
      )}
    </nav>
  );
}
