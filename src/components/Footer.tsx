import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-delice-green rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">D</span>
              </div>
              <span className="text-xl font-display font-bold text-delice-green">Délice</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              Délice Holding, le leader de l'industrie laitière en Tunisie. Nous nous engageons à offrir des produits sains et de qualité supérieure.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-delice-green transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-delice-green transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-delice-green transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-6">Navigation</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/shop" className="hover:text-delice-green">Boutique en ligne</Link></li>
              <li><Link to="/subscriptions" className="hover:text-delice-green">Abonnements</Link></li>
              <li><Link to="/recipes" className="hover:text-delice-green">Recettes & Astuces</Link></li>
              <li><Link to="/loyalty" className="hover:text-delice-green">Club Délice</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/contact" className="hover:text-delice-green">Contactez-nous</Link></li>
              <li><Link to="/faq" className="hover:text-delice-green">FAQ</Link></li>
              <li><Link to="/shipping" className="hover:text-delice-green">Livraison & Retours</Link></li>
              <li><Link to="/terms" className="hover:text-delice-green">Conditions Générales</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-center space-x-3">
                <Phone size={16} className="text-delice-green" />
                <span>+216 71 000 000</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={16} className="text-delice-green" />
                <span>contact@delice.tn</span>
              </li>
              <li className="flex items-center space-x-3">
                <MapPin size={16} className="text-delice-green" />
                <span>Zone Industrielle, Tunis, Tunisie</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p>© 2026 Délice Holding. Tous droits réservés.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-delice-green">Confidentialité</a>
            <a href="#" className="hover:text-delice-green">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
