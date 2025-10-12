import { Header } from "../Components/Header";
import { Footer } from "../Components/Footer";
import { Hero } from "../Components/Hero";
export const Home = () => {
  return (
    <div className="bg-gray-100 text-gray-800 font-sans">
      <Header />
      <Hero />
      <Footer />
    </div>
  );
};
