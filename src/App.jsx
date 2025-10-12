import React from "react";
import "./index.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "../Pages/home";
import { MonsterOrder } from "../Pages/MonsterOrder";
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/monster-order" element={<MonsterOrder />} />
      </Routes>
    </Router>
  );
};
export default App;
