"use client";

import Link from "next/link";

const categories = [
  {
    name: "Shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    link: "/category/shoes",
  },
  {
    name: "Mobiles",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    link: "/category/mobile",
  },
  {
    name: "Fashion",
    image: "https://images.unsplash.com/photo-1521334884684-d80222895322",
    link: "/category/fashion",
  },
  {
    name: "Watches",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552",
    link: "/category/watches",
  },
  {
    name: "Laptops",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    link: "/category/laptops",
  },
  {
    name: "Headphones",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552",
    link: "/category/headphones",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-[#050810] text-white px-4 md:px-6 py-16">

      {/* HEADER */}
      <section className="text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-bold">
          Shop by{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Categories
          </span>
        </h1>
        <p className="text-gray-400 mt-3">
          Choose your favorite category and explore products
        </p>
      </section>

      {/* CATEGORY GRID */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

        {categories.map((cat, i) => (
          <Link key={i} href={cat.link}>
            
            <div className="relative rounded-2xl overflow-hidden group cursor-pointer border border-white/10">

              {/* IMAGE */}
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition" />

              {/* TEXT */}
              <div className="absolute bottom-4 left-4">
                <h2 className="text-xl font-semibold">
                  {cat.name}
                </h2>
              </div>

            </div>

          </Link>
        ))}

      </section>

    </main>
  );
}