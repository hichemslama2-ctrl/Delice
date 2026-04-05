export interface Product {
  id: string;
  name: string;
  category: 'Milk' | 'Yogurt' | 'Cheese' | 'Juice' | 'Butter';
  price: number;
  description: string;
  image: string;
  nutrition: {
    calories: number;
    protein: number;
    calcium: number;
  };
  isSubscriptionAvailable: boolean;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  prepTime: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  ingredients: string[];
}

export interface CartItem extends Product {
  quantity: number;
  isSubscription: boolean;
}
