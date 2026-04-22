"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-50 bg-[#050810]/90 backdrop-blur-xl border-b border-blue-500/20">
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link href="/" className="text-2xl font-bold tracking-wide">
          <span className="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Pixelion
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex items-center gap-8 text-gray-300">

          <Link href="/" className="hover:text-blue-400 transition">
            Home
          </Link>

          {/* SHOP DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setShopOpen(true)}
            onMouseLeave={() => setShopOpen(false)}
          >
            <span className="cursor-pointer hover:text-blue-400 transition">
              Shop
            </span>

            <AnimatePresence>
              {shopOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-8 left-0 bg-[#0b1220] border border-blue-500/20 rounded-xl shadow-xl p-4 w-40"
                >
                  <Link href="/category/shoes" className="block py-2 hover:text-blue-400">
                    Shoes
                  </Link>
                  <Link href="/category/mobile" className="block py-2 hover:text-blue-400">
                    Mobile
                  </Link>
                  <Link href="/category/fashion" className="block py-2 hover:text-blue-400">
                    Fashion
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/about" className="hover:text-blue-400 transition">
            About
          </Link>

          <Link href="/contact" className="hover:text-blue-400 transition">
            Contact
          </Link>
        </nav>

        {/* RIGHT BUTTON */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/cart"
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
          >
            Cart
          </Link>
        </div>

        {/* MOBILE ICON */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            {open ? <X className="text-white" /> : <Menu className="text-white" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-[#050810] border-t border-blue-500/20 px-6 py-6 space-y-4"
          >
            <Link href="/" className="block text-gray-300 hover:text-blue-400">
              Home
            </Link>

            <Link href="/category/shoes" className="block text-gray-300 hover:text-blue-400">
              Shoes
            </Link>

            <Link href="/category/mobile" className="block text-gray-300 hover:text-blue-400">
              Mobile
            </Link>

            <Link href="/category/fashion" className="block text-gray-300 hover:text-blue-400">
              Fashion
            </Link>

            <Link href="/about" className="block text-gray-300 hover:text-blue-400">
              About
            </Link>

            <Link href="/contact" className="block text-gray-300 hover:text-blue-400">
              Contact
            </Link>

            <Link
              href="/cart"
              className="block bg-blue-500 text-center py-2 rounded-lg text-white"
            >
              Cart
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}