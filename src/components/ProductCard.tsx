import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Plus, Star } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../store';
import { formatCurrency } from '../lib/utils';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addItem = useCart((state) => state.addItem);

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {product.isSubscriptionAvailable && (
          <div className="absolute top-3 left-3 bg-delice-green text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
            Abonnement dispo
          </div>
        )}
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-medium text-delice-green uppercase tracking-wider">{product.category}</span>
          <div className="flex items-center text-yellow-400">
            <Star size={12} fill="currentColor" />
            <span className="text-[10px] text-gray-400 ml-1">(4.8)</span>
          </div>
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-delice-green transition-colors">
          {product.name}
        </h3>
        
        <p className="text-gray-500 text-sm line-clamp-2 mb-4 h-10">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-display font-bold text-delice-green">
            {formatCurrency(product.price)}
          </span>
          <button 
            onClick={() => addItem(product)}
            className="w-10 h-10 bg-delice-green text-white rounded-full flex items-center justify-center hover:scale-110 active:scale-90 transition-transform shadow-lg shadow-delice-green/20"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
