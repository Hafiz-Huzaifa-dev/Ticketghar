"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./Navbar";

export default function TicketPage() {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 px-10">
        <h2
          data-aos="fade-right"
          className="text-4xl font-bold text-cyan-400 mb-10"
        >
          🎟️ Ticket Ghar
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {["Bus", "Train", "Cinema"].map((item, i) => (
            <div
              key={i}
              data-aos="flip-left"
              className="bg-slate-900 rounded-2xl p-6 shadow-lg hover:scale-105 transition"
            >
              <h3 className="text-2xl font-semibold mb-3">{item} Ticket</h3>
              <p className="text-gray-400">
                Book your {item.toLowerCase()} ticket with secure payment and instant confirmation.
              </p>
              <button className="mt-4 px-6 py-2 bg-cyan-500 text-black rounded-full">
                Book Now
              </button>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
