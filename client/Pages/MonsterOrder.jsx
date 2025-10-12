import { Footer } from "../Components/Footer";
import { Header } from "../Components/Header";
import { HowItWorks } from "../Components/HowItWorks";
export const MonsterOrder = () => {
  return (
    <div>
      <Header />
      {/* Monster Order Form */}
      <section className="text-center py-16 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100">
        <h2 className="text-4xl font-bold mb-4">Bring Your Ideas to Life</h2>
        <p className="text-lg text-gray-700 mb-6">
          Get custom AI-generated and hand-crafted designs on shirts, mugs,
          posters & more.
        </p>
      </section>
      <HowItWorks />
      <section id="form" className="bg-white py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-semibold text-center mb-8">
            Request Your Custom Design
          </h3>
          <form className="space-y-6 bg-gray-50 p-8 rounded-lg shadow-md">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="name">
                Your Name
              </label>
              <input
                id="name"
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded"
                required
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
      <Footer />
    </div>
  );
};
