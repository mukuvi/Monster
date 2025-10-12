export const Order = () => {
  return (
    <>
      <div className="p-10 bg-white min-h-screen">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          🛒 Order Products
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Shirts */}
          <div className="border rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">👕 Shirts</h2>
            <ul className="space-y-2 text-gray-700">
              <li>Black T-Shirt</li>
              <li>White Hoodie</li>
              <li>Graphic Tee</li>
            </ul>
          </div>

          {/* Mugs */}
          <div className="border rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">☕ Mugs</h2>
            <ul className="space-y-2 text-gray-700">
              <li>Classic White Mug</li>
              <li>Monster Logo Mug</li>
              <li>Black Coffee Mug</li>
            </ul>
          </div>

          {/* Posters */}
          <div className="border rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">🖼️ Posters</h2>
            <ul className="space-y-2 text-gray-700">
              <li>Monster Wall Poster</li>
              <li>Motivational Print</li>
              <li>Custom Artwork</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};
