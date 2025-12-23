"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur">
      <nav className="max-w-7xl mx-auto flex justify-between px-8 py-4">
        <h1 className="text-2xl font-bold text-purple-400">
          EventSphere
        </h1>
        <div className="space-x-6">
          <Link href="/" className="hover:text-purple-400">Home</Link>
          <Link href="/Ticketghar" className="hover:text-purple-400">Events</Link>
        </div>
      </nav>
    </header>
  );
}
