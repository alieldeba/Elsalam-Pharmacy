export interface User {
  id: number;
  name: string;
  phone: string;
  password: string;
  image?: string;
  role: string;
  address?: string;
  cart: Cart;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: number;
  description: string;
  stock: number;
  sold: number;
  price: number;
  category: Category;
  drug: Drug;
  createdAt: string;
  updatedAt: string;
}

export interface Drug {
  id: number;
  name: string;
  image: string;
}

export interface Category {
  id: number;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface Cart {
  id: number;
  cartItems: Product[];
  user: User;
  totalPrice: number;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: number;
  cartItems: Product[];
  user: User;
  totalPrice: number;
  createdAt: string;
  updatedAt: string;
}
