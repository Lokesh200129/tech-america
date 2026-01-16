"use client";

import React, { useState } from "react";

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      alert("Please agree to the terms & conditions.");
      return;
    }
    alert(`Thanks for subscribing with ${email}!`);
    setEmail("");
    setAgreed(false);
  };

  return (
    <section className="max-w-5xl  col-span-full  bg-white border-2 border-blue-400 shadow-lg rounded-2xl px-6 sm:px-8 py-12 mt-12">
      <div className="text-left">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-4">
          Stay in the Loop
        </h2>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-start gap-4"
        >
          <input
            type="email"
            required
            placeholder="Your email address"
            className="w-full sm:w-2/3 px-5 py-3 rounded-lg border border-green-300 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className="w-full sm:w-2/3 text-left flex items-start gap-2">
            <input
              type="checkbox"
              id="terms"
              className="mt-1"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <label htmlFor="terms" className="text-sm text-gray-700">
              I have read and agree to the{" "}
              <span className="text-red-600 underline cursor-pointer">
                terms & conditions
              </span>
            </label>
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto bg-blue-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition duration-300"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
