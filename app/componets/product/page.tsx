"use client";

import { useState } from "react";

const product = {
  name: "Nike Air Max Shoes",
  price: 4999,
  description:
    "High-quality running shoes with premium comfort and stylish design. Perfect for daily wear and sports.",
  images: [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb",
    "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a",
  ],
};

export default function Page() {
  const [mainImage, setMainImage] = useState(product.images[0]);

  return (
    <main className="min-h-screen bg-[#050810] text-white px-4 md:px-6 py-16">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

        {/* ================= IMAGES ================= */}
        <div>
          {/* MAIN IMAGE */}
          <div className="rounded-2xl overflow-hidden border border-white/10">
            <img
              src={mainImage}
              alt="product"
              className="w-full h-[350px] md:h-[450px] object-cover hover:scale-105 transition duration-500"
            />
          </div>

          {/* THUMBNAILS */}
          <div className="flex gap-4 mt-4">
            {product.images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setMainImage(img)}
                className={`w-20 h-20 object-cover rounded-xl cursor-pointer border ${
                  mainImage === img
                    ? "border-blue-500"
                    : "border-white/10"
                }`}
              />
            ))}
          </div>
        </div>

        {/* ================= DETAILS ================= */}
        <div className="flex flex-col justify-center">

          <h1 className="text-2xl md:text-4xl font-bold">
            {product.name}
          </h1>

          <p className="text-blue-400 text-xl mt-2">
            ₹{product.price}
          </p>

          <p className="text-gray-400 mt-4 text-sm md:text-base">
            {product.description}
          </p>

          {/* BUTTONS */}
          <div className="flex gap-4 mt-6">
            <button className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-xl transition">
              Add to Cart
            </button>

            <button className="border border-blue-500 px-6 py-3 rounded-xl hover:bg-blue-500/10 transition">
              Buy Now
            </button>
          </div>

          {/* EXTRA INFO */}
          <div className="mt-8 space-y-2 text-sm text-gray-400">
            <p>✔ Free Delivery</p>
            <p>✔ 7 Days Return</p>
            <p>✔ Secure Payment</p>
          </div>

        </div>

      </div>

    </main>
  );
}