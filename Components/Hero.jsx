import React from "react";
import { Order } from "./Order";
import { HowItWorks } from "./HowItWorks";

export const Hero = () => {
  return (
    <div>
      <section className="text-center py-16 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100">
        <h2 className="text-4xl font-bold mb-4">Welcome to Monster Studio</h2>
        <p className="text-lg text-gray-700 mb-6">
          Get custom AI-generated and hand-crafted designs on shirts, mugs,
          posters & more.
        </p>
        <a
          href="#form"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Start Your Design
        </a>
      </section>
      <HowItWorks />
      <Order />
    </div>
  );
};
