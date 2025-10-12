import React from "react";
import { Order } from "./Order";
import { Link } from "react-router";
export const Hero = () => {
  return (
    <div>
      <section className="text-center py-16 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100">
        <div className="top-hero">
          <h2 className="text-4xl font-bold mb-4">Welcome to Monster Studio</h2>
          <p className="text-lg text-gray-700 mb-6">
            Get custom AI-generated and hand-crafted designs on shirts, mugs,
            posters & more.
          </p>
          <Link
            to="/monster-order"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Start Your Design
          </Link>
          <Link className="bg-white text-black px-6 m-6 py-3 rounded-lg hover:bg-blue-700">
            Search ...
          </Link>
        </div>
        <div className="mt-7">
          <Link className="bg-blue-600 text-white px-6 m-6 py-3 rounded-lg hover:bg-blue-700">
            Shirts
          </Link>
          <Link className="bg-blue-600 text-white px-6 m-6 py-3 rounded-lg hover:bg-blue-700">
            Mugs
          </Link>
          <Link className="bg-blue-600 text-white px-6 m-6 py-3 rounded-lg hover:bg-blue-700">
            Posters
          </Link>
          <Link className="bg-blue-600 text-white px-6 m-6 py-3 rounded-lg hover:bg-blue-700">
            Favorites
          </Link>
          <Link className="bg-blue-600 text-white px-6 m-6 py-3 rounded-lg hover:bg-blue-700">
            popular
          </Link>
        </div>
      </section>

      <Order />
    </div>
  );
};
