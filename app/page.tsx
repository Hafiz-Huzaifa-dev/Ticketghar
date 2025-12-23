"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./component/Navbar";
export default function Home() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center px-6 text-center">
        <div>
          <h1
            data-aos="fade-down"
            className="text-6xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
          >
            Discover Live Events
          </h1>

          <p
            data-aos="fade-up"
            className="mt-6 text-gray-300 max-w-2xl mx-auto"
          >
            Book tickets for concerts, conferences, sports & exclusive events
            with a premium experience.
          </p>

          <button
            data-aos="zoom-in"
            className="mt-8 px-10 py-4 rounded-full bg-purple-500 hover:bg-purple-600 text-black font-semibold"
          >
            Explore Events
          </button>
        </div>
      </main>
    </>
  );
}
