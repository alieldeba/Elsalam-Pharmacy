export interface Product {
  _id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  sold: number;
  price: number;
  imageCover: string;
  images: string[];
  category: {
    name: string;
    slug: string;
  };
  subCategories: string[];
  numberOfRatings: number;
  averageRating: number;
  colors: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  icon?: React.ReactElement;
  productCount: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  _id: string;
  name: string;
  slug: string;
  email: string;
  password: string;
  image?: string;
  role: string;
  wishlist: [];
  active: boolean;
  addresses: [];
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  _id: string;
  title: string;
  rating: number;
  user: {
    _id: string;
    name: string;
    image?: string;
  };
  product: string;
  createdAt: string;
  updatedAt: string;
}

export interface Coupon {
  _id: string;
  name: string;
  expire: number;
  discount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  _id: string;
  alias: string;
  details: string;
  phone: string;
  postalCode: number;
}

export interface Cart {
  status: string;
  numOfCartItems: number;
  data: {
    _id: string;
    cartItems: {
      title: string;
      slug: string;
      description: string;
      price: number;
      quantity: number;
      sold: number;
      imageCover: string;
      images?: string[];
      subCategories?: string[];
      numberOfRatings: number;
      colors?: string[];
      product: string;
      _id: string;
    }[];
    user: string;
    totalCartPrice?: number;
    createdAt: string;
    updatedAt: string;
  };
}
