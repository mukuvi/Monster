import { Header } from "../Components/Header";
import { Footer } from "../Components/Footer";
import { Hero } from "../Components/Hero";
import { Order } from "../Components/Order";
export const Home = () => {
  return (
    <div className="bg-gray-100 text-gray-800 font-sans">
      <Header />
      <Hero />
      <Footer />
    </div>
  );
};
