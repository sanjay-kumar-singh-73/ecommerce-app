"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#050810] text-gray-300 border-t border-blue-500/20">

      {/* TOP SECTION */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

        {/* LOGO + ABOUT */}
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Pixelion
          </h2>
          <p className="mt-3 text-sm text-gray-400">
            Your one-stop destination for premium products with modern design and fast delivery.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-blue-400 transition">Home</Link></li>
            <li><Link href="/category" className="hover:text-blue-400 transition">Categories</Link></li>
            <li><Link href="/shop" className="hover:text-blue-400 transition">Shop</Link></li>
            <li><Link href="/contact" className="hover:text-blue-400 transition">Contact</Link></li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h3 className="text-white font-semibold mb-3">Support</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:text-blue-400 transition">Help Center</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition">Terms & Conditions</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition">Refund Policy</Link></li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h3 className="text-white font-semibold mb-3">Newsletter</h3>
          <p className="text-sm text-gray-400 mb-3">
            Subscribe to get latest updates and offers.
          </p>

          <form className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Enter email"
              className="px-3 py-2 rounded-lg bg-white/10 border border-white/10 focus:outline-none focus:border-blue-500 text-sm w-full"
            />
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg text-sm"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10 text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} Pixelion. All rights reserved.
      </div>

    </footer>
  );
}