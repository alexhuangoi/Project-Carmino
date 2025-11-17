import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import CategoriaTechno from "./pages/CategoriaTechno";
import Destaque from "./pages/Destaque";
import Assinar from "./pages/Assinar";
import Menu from "./pages/Menu";
import Login from "./pages/Login";
import CriarConta from "./pages/CriarConta";



function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categoria/techno" element={<CategoriaTechno />} />
        <Route path="/destaque" element={<Destaque />} />
        <Route path="/assinar" element={<Assinar />} />
        <Route path="/admin" element={<Menu />} />
        <Route path="/login" element={<Login />} />
        <Route path="/criar-conta" element={<CriarConta />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
