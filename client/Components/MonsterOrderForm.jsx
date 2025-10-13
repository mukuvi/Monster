import { useState } from "react";
import axios from "axios";
export const MonsterOrderForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("T-shirt");
  const [description, setDescription] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const result = await axios.post(
        "http://localhost:8000/monster/monsterform",
        {
          name,
          email,
          category,
          description,
        }
      );
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div>
      <section id="form" className="bg-white py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-semibold text-center mb-8">
            Request Your Custom Design
          </h3>
          <form
            onSubmit={handleSubmit}
            className="space-y-6 bg-gray-50 p-8 rounded-lg shadow-md"
          >
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="name">
                Your Name
              </label>
              <input
                id="name"
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="email">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                className="w-full px-4 py-2 border border-gray-300 rounded"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label
                className="block text-sm font-medium mb-1"
                htmlFor="category"
              >
                Design Category
              </label>
              <select
                id="category"
                className="w-full px-4 py-2 border border-gray-300 rounded"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>T-Shirt</option>
                <option>Mug</option>
                <option>Poster</option>
                <option>Phone Case</option>
                <option>Sticker Pack</option>
              </select>
            </div>
            <div>
              <label
                className="block text-sm font-medium mb-1"
                htmlFor="description"
              >
                Describe Your Idea
              </label>
              <textarea
                id="description"
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded"
                placeholder="E.g. A cat astronaut in space with my name"
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
            >
              Submit Request
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
