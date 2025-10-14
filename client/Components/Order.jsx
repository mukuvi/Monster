export const Order = () => {
  const featuredProducts = [
    {
      id: 1,
      name: "Monster T-Shirt",
      price: "$25",
      image: "/images/shirt1.jpg",
    },
    {
      id: 2,
      name: "Monster Mug",
      price: "$15",
      image: "/images/mug1.jpg",
    },
    {
      id: 3,
      name: "Monster Poster",
      price: "$10",
      image: "/images/poster1.jpg",
    },
  ];

  return (
    <div className="px-4 py-6 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        Featured Products
      </h2>

      <div className="flex gap-6 overflow-x-auto pb-2">
        {featuredProducts.map((product) => (
          <div
            key={product.id}
            className="min-w-[220px] bg-white shadow-md rounded-lg p-4"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-40 object-cover rounded"
            />
            <h3 className="mt-3 text-lg font-semibold text-gray-700">
              {product.name}
            </h3>
            <p className="text-blue-600 font-bold">{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
