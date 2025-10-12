import React from "react";

export const Header = () => {
  return (
    <div>
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Monster Studio</h1>
          <nav>
            <a href="#how" className="text-gray-600 hover:text-blue-600 px-4">
              How It Works
            </a>
            <a href="#form" className="text-gray-600 hover:text-blue-600 px-4">
              Order
            </a>
            <a href="#form" className="text-gray-600 hover:text-blue-600 px-4">
              Monster Order
            </a>
          </nav>
        </div>
      </header>
    </div>
  );
};
