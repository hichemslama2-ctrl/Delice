import { Product, Recipe } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Lait Entier Délice',
    category: 'Milk',
    price: 1.450,
    description: 'Le bon goût du lait frais collecté auprès de nos fermiers locaux.',
    image: 'https://picsum.photos/seed/milk/400/400',
    nutrition: { calories: 65, protein: 3.2, calcium: 120 },
    isSubscriptionAvailable: true,
  },
  {
    id: '2',
    name: 'Yaourt Nature Brassé',
    category: 'Yogurt',
    price: 0.450,
    description: 'Onctueux et riche en ferments lactiques pour votre santé.',
    image: 'https://picsum.photos/seed/yogurt/400/400',
    nutrition: { calories: 55, protein: 4.1, calcium: 150 },
    isSubscriptionAvailable: true,
  },
  {
    id: '3',
    name: 'Fromage Frais "Le Carré"',
    category: 'Cheese',
    price: 3.200,
    description: 'Un fromage frais et fondant, idéal pour vos tartines.',
    image: 'https://picsum.photos/seed/cheese/400/400',
    nutrition: { calories: 220, protein: 8.5, calcium: 450 },
    isSubscriptionAvailable: false,
  },
  {
    id: '4',
    name: 'Jus d\'Orange 100% Pur Fruit',
    category: 'Juice',
    price: 2.800,
    description: 'Le plein de vitamines C pour bien commencer la journée.',
    image: 'https://picsum.photos/seed/juice/400/400',
    nutrition: { calories: 45, protein: 0.7, calcium: 10 },
    isSubscriptionAvailable: true,
  },
];

export const RECIPES: Recipe[] = [
  {
    id: '1',
    title: 'Gâteau au Yaourt Délice',
    description: 'Le classique indémodable, moelleux et facile à réaliser en famille.',
    image: 'https://picsum.photos/seed/cake/600/400',
    prepTime: '45 min',
    difficulty: 'Easy',
    ingredients: ['1 pot de yaourt Délice', '3 pots de farine', '2 pots de sucre', '3 œufs'],
  },
  {
    id: '2',
    title: 'Smoothie Fraise & Lait',
    description: 'Une boisson rafraîchissante et nutritive pour le goûter.',
    image: 'https://picsum.photos/seed/smoothie/600/400',
    prepTime: '10 min',
    difficulty: 'Easy',
    ingredients: ['250ml de lait Délice', '200g de fraises', '1 cuillère de miel'],
  },
];
