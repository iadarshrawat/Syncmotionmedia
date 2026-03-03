"use client";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <main className="pt-32 max-w-xl mx-auto px-6">
      <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
      {sent ? (
        <p className="text-green-400">Message sent successfully!</p>
      ) : (
        <form onSubmit={(e)=>{e.preventDefault();setSent(true)}} className="space-y-4">
          <input className="w-full p-3 bg-black border border-white/20 rounded" placeholder="Name" />
          <input className="w-full p-3 bg-black border border-white/20 rounded" placeholder="Email" />
          <textarea className="w-full p-3 bg-black border border-white/20 rounded" placeholder="Message" />
          <button className="px-6 py-3 bg-white text-black rounded">Send</button>
        </form>
      )}
    </main>
  );
}