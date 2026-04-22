"use client";

import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Nike Air Shoes",
    price: 2999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  },
  {
    id: 2,
    name: "iPhone 14",
    price: 79999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 4999,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552",
  },
  {
    id: 4,
    name: "Headphones",
    price: 1999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  },
  {
    id: 5,
    name: "Laptop",
    price: 55999,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
  },
  {
    id: 6,
    name: "T-Shirt",
    price: 999,
    image: "https://images.unsplash.com/photo-1521334884684-d80222895322",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-[#050810] text-white">

      {/* ================= HERO ================= */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-20 text-center">

        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Shop Premium{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Products
          </span>
        </h1>

        <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm md:text-lg">
          Experience next-gen shopping with modern UI, fast performance and stunning design.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link href="/category" className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-xl transition">
            Explore Categories
          </Link>

          <Link href="/shop" className="border border-blue-500 px-6 py-3 rounded-xl hover:bg-blue-500/10 transition">
            Shop Now
          </Link>
        </div>
      </section>

      {/* ================= PRODUCTS ================= */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16">

        <h2 className="text-2xl md:text-3xl font-bold mb-10">
          Featured Products
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden hover:scale-105 hover:shadow-blue-500/20 hover:shadow-xl transition duration-300 group"
            >
              {/* IMAGE */}
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* CONTENT */}
              <div className="p-4">
                <h3 className="text-sm md:text-base font-medium">
                  {item.name}
                </h3>

                <p className="text-blue-400 mt-1 text-sm">
                  ₹{item.price}
                </p>

                <button className="mt-3 w-full bg-blue-500 hover:bg-blue-600 py-2 rounded-lg text-sm transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* ================= CTA ================= */}
      {/* <section className="text-center py-20 px-4">
        <h2 className="text-3xl md:text-4xl font-bold">
          Upgrade Your Shopping 🚀
        </h2>

        <Link
          href="/shop"
          className="mt-6 inline-block bg-blue-500 px-8 py-3 rounded-xl hover:bg-blue-600 transition"
        >
          Start Now
        </Link>
      </section> */}

    </main>
  );
}