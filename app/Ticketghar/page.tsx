"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "../component/Navbar";

const events = [
  { title: "Music Concert", place: "Lahore" },
  { title: "Tech Conference", place: "Karachi" },
  { title: "Cricket Match", place: "Multan" },
];

export default function Events() {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <>
      <Navbar />
      <main className="pt-32 px-8 max-w-7xl mx-auto">
        <h2
          data-aos="fade-right"
          className="text-4xl font-bold text-purple-400 mb-10"
        >
          Upcoming Events
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {events.map((e, i) => (
            <div
              key={i}
              data-aos="flip-up"
              className="bg-slate-900 rounded-2xl p-6 shadow-xl hover:scale-105 transition"
            >
              <h3 className="text-2xl font-semibold mb-2">
                {e.title}
              </h3>
              <p className="text-gray-400">{e.place}</p>

              <button className="mt-4 px-6 py-2 rounded-full bg-purple-500 text-black">
                Book Ticket
              </button>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
