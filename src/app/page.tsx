// src/app/page.tsx
import React from "react";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-pink-50 text-gray-800">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-4 bg-gradient-to-r from-pink-300 to-pink-500 text-white">
        <h1 className="text-5xl font-extrabold mb-4">Welcome to Beauty Salon</h1>
        <p className="text-lg max-w-2xl">
          Refresh your style with our professional beauty and wellness services.
        </p>
        <button className="mt-6 bg-white text-pink-600 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-gray-100 transition">
          Book Appointment
        </button>
      </section>

      {/* Services Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <Image src="/hair.jpg" alt="Hair Styling" width={400} height={300} className="rounded-xl mb-4" />
            <h3 className="text-xl font-semibold">Hair Styling</h3>
            <p className="mt-2 text-gray-600">Trendy haircuts & styling by experts.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <Image src="/facial.jpg" alt="Facial" width={400} height={300} className="rounded-xl mb-4" />
            <h3 className="text-xl font-semibold">Facials</h3>
            <p className="mt-2 text-gray-600">Glow with our rejuvenating facial treatments.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <Image src="/nails.jpg" alt="Nails" width={400} height={300} className="rounded-xl mb-4" />
            <h3 className="text-xl font-semibold">Nail Art</h3>
            <p className="mt-2 text-gray-600">Creative & elegant nail designs.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 bg-pink-100 text-center">
        <h2 className="text-3xl font-bold mb-6">About Us</h2>
        <p className="max-w-3xl mx-auto text-gray-700">
          At Beauty Salon, we believe in bringing out the best version of you. 
          With a team of highly skilled professionals, we provide premium salon 
          services tailored to your style and comfort.
        </p>
      </section>

      {/* Gallery Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">Our Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <Image src="/gallery1.jpg" alt="Gallery 1" width={400} height={300} className="rounded-xl shadow" />
          <Image src="/gallery2.jpg" alt="Gallery 2" width={400} height={300} className="rounded-xl shadow" />
          <Image src="/gallery3.jpg" alt="Gallery 3" width={400} height={300} className="rounded-xl shadow" />
          <Image src="/gallery4.jpg" alt="Gallery 4" width={400} height={300} className="rounded-xl shadow" />
          <Image src="/gallery5.jpg" alt="Gallery 5" width={400} height={300} className="rounded-xl shadow" />
          <Image src="/gallery6.jpg" alt="Gallery 6" width={400} height={300} className="rounded-xl shadow" />
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-6 bg-pink-200 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
        <p className="mb-4">Book your appointment today!</p>
        <p className="mb-2">📍 Main Market, Lahore</p>
        <p className="mb-2">📞 +92 300 1234567</p>
        <p className="mb-6">✉️ info@beautysalon.com</p>
        <button className="bg-pink-600 text-white px-6 py-3 rounded-full shadow hover:bg-pink-700 transition">
          Get in Touch
        </button>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center bg-pink-500 text-white">
        <p>© 2025 Beauty Salon. All rights reserved.</p>
      </footer>
    </main>
  );
}
