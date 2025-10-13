import { Footer } from "../Components/Footer";
import { Header } from "../Components/Header";
import { HowItWorks } from "../Components/HowItWorks";
import { MonsterOrderForm } from "../Components/MonsterOrderForm";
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
      <MonsterOrderForm />
      <Footer />
    </div>
  );
};
