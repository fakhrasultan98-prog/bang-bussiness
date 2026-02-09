"use client";

import Image from "next/image";

const products = [
  {
    name: "Bridal Wear",
    img: "/products/bridal.jpg",
    description: "بہترین کوالٹی اور خوبصورت فنش",
  },
  {
    name: "Party Wear",
    img: "/products/party.jpg",
    description: "خوبصورت اور منفرد ڈیزائن",
  },
  {
    name: "Glass Bangles",
    img: "/products/glass.jpg",
    description: "ہلکی اور شفاف چوڑیاں",
  },
  {
    name: "Golden Bangles",
    img: "/products/golden.jpg",
    description: "سنہری اور نفیس ڈیزائن",
  },
  {
    name: "Customized Sets",
    img: "/products/custom.jpg",
    description: "آپ کے پسند کے مطابق تیار",
  },
  {
    name: "Daily Wear",
    img: "/products/daily.jpg",
    description: "روزمرہ کے استعمال کے لیے بہترین",
  },
];

export default function BanglesLandingPage() {
  return (
    <main className="bg-gradient-to-b from-pink-50 to-white text-gray-800">

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center text-center">
        <Image
          src="/bangles.jpg"
          alt="Elegant Bangles"
          fill
          className="object-cover"
          unoptimized
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white">
            Elegant Bangles Collection
          </h1>
          <p className="mt-4 text-xl text-white">
            Bridal • Party Wear • Customized Bangles
          </p>
          <p className="mt-2 text-lg text-white">
            خوبصورتی جو آپ کی شخصیت کو نکھار دے
          </p>
          <a
            href="https://wa.me/923XXXXXXXXX"
            target="_blank"
            className="mt-6 px-10 py-4 bg-pink-600 hover:bg-pink-700 rounded-full font-bold text-white transition"
          >
            WhatsApp Order
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Image
            src="/about.jpg"
            alt="About Bangles"
            width={600}
            height={400}
            className="rounded-3xl shadow-lg"
            unoptimized
          />
          <div>
            <h2 className="text-4xl font-bold text-pink-700">
              About Our Bangles
            </h2>
            <p className="mt-6 text-lg">
              We provide premium quality bangles with elegant designs for weddings, parties, and daily wear.
            </p>
            <p className="mt-4 text-lg">
              ہماری چوڑیاں اعلیٰ معیار اور نفیس ڈیزائن کے ساتھ تیار کی جاتی ہیں
            </p>
          </div>
        </div>
      </section>

      {/* COLLECTION */}
      <section className="bg-pink-50 py-20 px-6">
        <h2 className="text-4xl font-bold text-center text-pink-700">
          Our Collection
        </h2>
        <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {products.map((product, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow hover:shadow-xl transition text-center">
               <Image
                src="gold.jpg" 
                alt={product.name}
                width={300}
                height={220}
                className="mx-auto rounded-xl"
                unoptimized
              />
              <h3 className="mt-4 text-xl font-semibold">{product.name}</h3>
              <p className="mt-2 text-gray-600">{product.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-pink-700 py-20 text-white text-center px-6">
        <h2 className="text-4xl font-bold">Order Your Favorite Bangles Today</h2>
        <p className="mt-4 text-lg">ابھی واٹس ایپ پر آرڈر کریں</p>
        <a
          href="https://wa.me/923XXXXXXXXX"
          target="_blank"
          className="inline-block mt-8 px-12 py-4 bg-white text-pink-700 font-bold rounded-full hover:bg-gray-100 transition"
        >
          WhatsApp Now
        </a>
      </section>

      {/* FOOTER */}
      <footer className="py-6 text-center text-gray-500 text-sm">
        © 2026 Elegant Bangles
      </footer>

    </main>
  );
}
