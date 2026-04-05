import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, User, Search } from 'lucide-react';
import { useCart } from '../store';
import { cn } from '../lib/utils';

export const Header = () => {
  const cartItems = useCart((state) => state.items);
  const itemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-delice-green rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">D</span>
            </div>
            <span className="text-2xl font-display font-bold text-delice-green">Délice</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/shop" className="text-gray-600 hover:text-delice-green font-medium">Boutique</Link>
            <Link to="/recipes" className="text-gray-600 hover:text-delice-green font-medium">Recettes</Link>
            <Link to="/about" className="text-gray-600 hover:text-delice-green font-medium">Notre Histoire</Link>
            <Link to="/locator" className="text-gray-600 hover:text-delice-green font-medium">Points de Vente</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-5">
            <button className="p-2 text-gray-500 hover:text-delice-green transition-colors">
              <Search size={22} />
            </button>
            <Link to="/account" className="p-2 text-gray-500 hover:text-delice-green transition-colors">
              <User size={22} />
            </Link>
            <Link to="/cart" className="relative p-2 text-gray-500 hover:text-delice-green transition-colors">
              <ShoppingCart size={22} />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            <button className="md:hidden p-2 text-gray-500">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
