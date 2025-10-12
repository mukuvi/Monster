import React from "react";

export const Footer = () => {
  return (
    <div>
      <footer className="bg-gray-800 text-white text-center py-6 mt-10">
        <p>
          © {new Date().getFullYear()} Monster Studio. Built by
          <a
            href="https://github.com/mukuvi"
            className="text-blue-400 ps-2 hover:underline"
            // target="_blank"
            rel="noopener noreferrer"
          >
            Mukuvi
          </a>
        </p>
      </footer>
    </div>
  );
};
