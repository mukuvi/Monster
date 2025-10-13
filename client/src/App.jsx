import "./index.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "../Pages/Home";
import { MonsterOrder } from "../Pages/MonsterOrder";
import { Login } from "../Pages/Login";
import { NotFound } from "../Pages/NotFound";
import { Gift } from "../Pages/Gift";
import { Register } from "../Pages/Register";
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/monster-order" element={<MonsterOrder />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/buy-gift" element={<Gift />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};
export default App;
