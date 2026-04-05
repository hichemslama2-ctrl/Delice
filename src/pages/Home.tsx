import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS, RECIPES } from '../constants';

export const Home = () => {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-delice-beige">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/farm/1920/1080" 
            className="w-full h-full object-cover opacity-20"
            alt="Tunisian Farm"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-delice-beige via-delice-beige/80 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-delice-green/20">
              <span className="flex h-2 w-2 rounded-full bg-delice-green animate-pulse"></span>
              <span className="text-xs font-bold text-delice-green uppercase tracking-widest">N°1 en Tunisie</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display leading-[1.1]">
              Le goût de la <span className="text-delice-green">fraîcheur</span>, <br />
              directement chez vous.
            </h1>
            
            <p className="text-lg text-gray-600 max-w-xl leading-relaxed">
              Découvrez la qualité Délice : des produits laitiers frais, sains et savoureux, collectés chaque jour auprès de nos fermiers locaux pour nourrir votre famille.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link to="/shop" className="btn-primary flex items-center space-x-2">
                <span>Commander maintenant</span>
                <ArrowRight size={18} />
              </Link>
              <button className="flex items-center space-x-3 text-delice-dark font-bold hover:text-delice-green transition-colors group px-4">
                <div className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center group-hover:border-delice-green transition-colors">
                  <Play size={16} fill="currentColor" className="ml-1" />
                </div>
                <span>Notre Histoire</span>
              </button>
            </div>

            <div className="flex items-center space-x-8 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                    className="w-10 h-10 rounded-full border-2 border-white"
                    alt="User"
                  />
                ))}
              </div>
              <div className="text-sm">
                <p className="font-bold text-gray-900">8M+ Tunisiens</p>
                <p className="text-gray-500">nous font confiance chaque jour</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
              <img 
                src="https://picsum.photos/seed/dairy-products/800/1000" 
                alt="Délice Products"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Badges */}
            <div className="absolute -top-6 -right-6 bg-white p-6 rounded-2xl shadow-xl z-20 animate-bounce-slow">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-delice-green">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Qualité</p>
                  <p className="text-sm font-bold">100% Naturel</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-50 grayscale hover:grayscale-0 transition-all">
            <div className="flex justify-center font-display font-black text-2xl">ISO 22000</div>
            <div className="flex justify-center font-display font-black text-2xl">HALAL</div>
            <div className="flex justify-center font-display font-black text-2xl">FSSC</div>
            <div className="flex justify-center font-display font-black text-2xl">TUNISIE</div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl">Nos Incontournables</h2>
            <p className="text-gray-500 max-w-lg">
              Les produits préférés des familles tunisiennes, livrés directement de la ferme à votre table.
            </p>
          </div>
          <Link to="/shop" className="btn-secondary flex items-center space-x-2">
            <span>Voir toute la boutique</span>
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Health & Sustainability */}
      <section className="bg-delice-green py-24 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path fill="#FFFFFF" d="M45.7,-77.6C58.9,-71.1,69.1,-58.5,76.4,-44.7C83.7,-30.9,88,-15.5,87.1,-0.5C86.2,14.4,80,28.8,71.8,41.4C63.6,54,53.4,64.8,40.9,72.4C28.4,80,13.6,84.4,-1.4,86.8C-16.4,89.2,-32.8,89.6,-46.8,83.5C-60.8,77.4,-72.4,64.8,-80.1,50.7C-87.8,36.6,-91.6,21,-91.1,5.6C-90.6,-9.8,-85.8,-25,-77.3,-38.2C-68.8,-51.4,-56.6,-62.6,-42.8,-68.8C-29,-75,-14.5,-76.2,0.8,-77.6C16.1,-79,32.5,-84.1,45.7,-77.6Z" transform="translate(100 100)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-6xl text-white">Engagés pour votre <br /> <span className="text-yellow-300">bien-être</span>.</h2>
            <div className="space-y-6">
              {[
                { title: "Soutien aux fermiers locaux", desc: "Nous collaborons avec plus de 10,000 petits producteurs tunisiens." },
                { title: "Qualité certifiée", desc: "Des contrôles rigoureux à chaque étape de la production." },
                { title: "Innovation santé", desc: "Des produits enrichis pour répondre aux besoins nutritionnels." }
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={24} className="text-yellow-300" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">{item.title}</h4>
                    <p className="text-green-50 opacity-80">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="bg-white text-delice-green px-8 py-4 rounded-full font-bold hover:bg-yellow-300 hover:text-delice-green transition-colors">
              Découvrir nos engagements
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <img src="https://picsum.photos/seed/farmer1/400/500" className="rounded-3xl shadow-2xl mt-12" alt="Farmer" referrerPolicy="no-referrer" />
            <img src="https://picsum.photos/seed/farmer2/400/500" className="rounded-3xl shadow-2xl" alt="Farmer" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

      {/* Recipes Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl">Cuisinez avec Délice</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Inspirez-vous de nos recettes gourmandes et saines pour régaler toute la famille.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {RECIPES.map((recipe) => (
            <div key={recipe.id} className="group relative rounded-3xl overflow-hidden aspect-[16/9] shadow-lg">
              <img 
                src={recipe.image} 
                alt={recipe.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
                <div className="flex items-center space-x-4 text-white/80 text-xs font-bold uppercase tracking-widest mb-2">
                  <span>{recipe.prepTime}</span>
                  <span>•</span>
                  <span>{recipe.difficulty}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{recipe.title}</h3>
                <button className="w-fit bg-white text-delice-dark px-6 py-2 rounded-full font-bold text-sm hover:bg-delice-green hover:text-white transition-colors">
                  Voir la recette
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] p-12 md:p-20 shadow-2xl border border-gray-100 text-center space-y-8 relative overflow-hidden">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-delice-beige rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-delice-green/5 rounded-full blur-3xl"></div>
          
          <div className="space-y-4 relative z-10">
            <h2 className="text-4xl">Rejoignez le Club Délice</h2>
            <p className="text-gray-500 max-w-md mx-auto">
              Inscrivez-vous pour recevoir des offres exclusives, des recettes et des conseils nutritionnels.
            </p>
          </div>
          
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4 relative z-10">
            <input 
              type="email" 
              placeholder="votre@email.com" 
              className="flex-1 bg-gray-50 border-none rounded-full px-6 py-4 focus:ring-2 focus:ring-delice-green outline-none"
            />
            <button type="submit" className="btn-primary">
              S'inscrire
            </button>
          </form>
          
          <p className="text-[10px] text-gray-400 uppercase tracking-widest">
            En vous inscrivant, vous acceptez notre politique de confidentialité.
          </p>
        </div>
      </section>
    </div>
  );
};
