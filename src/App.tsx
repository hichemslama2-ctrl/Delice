import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';

// Placeholder pages
const Shop = () => <div className="min-h-screen flex items-center justify-center"><h1>Boutique en construction</h1></div>;
const Recipes = () => <div className="min-h-screen flex items-center justify-center"><h1>Recettes en construction</h1></div>;
const Cart = () => <div className="min-h-screen flex items-center justify-center"><h1>Panier en construction</h1></div>;

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/cart" element={<Cart />} />
            {/* Add more routes as needed */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
