import React from "react";
import { Header } from "../Components/Header";
import { Footer } from "../Components/Footer";

export const Gift = () => {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg bg-white p-10 rounded-3xl shadow-xl border border-blue-100">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-blue-700 mb-2">
              🎁 Send a Special Gift
            </h2>
            <p className="text-gray-500 text-sm">
              Brighten someone's day with a thoughtful surprise.
            </p>
          </div>

          <form className="space-y-6">
            {/* Recipient Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Recipient Name
              </label>
              <input
                type="text"
                placeholder="James Ngandu"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Recipient Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Recipient Email
              </label>
              <input
                type="email"
                placeholder="james@example.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Gift Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Gift
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400">
                <option value="">Choose a gift</option>
                <option value="shirt">👕 Shirt</option>
                <option value="mug">☕ Mug</option>
                <option value="poster">🖼️ Poster</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                placeholder="Write a special message..."
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
            >
              ✨ Send Gift
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};
