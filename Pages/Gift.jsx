import React from "react";

export const Gift = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-lg bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          🎁 Send a Gift
        </h2>

        <form className="space-y-4">
          {/* Recipient Name */}
          <div>
            <label className="block text-gray-700 mb-1">Recipient Name</label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Recipient Email */}
          <div>
            <label className="block text-gray-700 mb-1">Recipient Email</label>
            <input
              type="email"
              placeholder="john@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Gift Type */}
          <div>
            <label className="block text-gray-700 mb-1">Select Gift</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Choose a gift</option>
              <option value="shirt">Shirt</option>
              <option value="mug">Mug</option>
              <option value="poster">Poster</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="block text-gray-700 mb-1">Message</label>
            <textarea
              placeholder="Write a special message..."
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition"
          >
            Send Gift
          </button>
        </form>
      </div>
    </div>
  );
};
