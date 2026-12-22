export type PageView = 'home' | 'products' | 'details';

export type ProductSize = 'S' | 'M' | 'L' | 'XL' | '2XL' | '3XL';

export type ProductCategory =
  | 'All'
  | 'New Arrivals'
  | 'Classic Wears'
  | 'Best Deals'
  | 'Streetwear & Tees'
  | 'Footwear';

export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  image: string;
  gallery: string[];
  category: Exclude<ProductCategory, 'All'>;
  section?: 'new-arrivals' | 'classic-wears' | 'best-deals';
  sizes: ProductSize[];
  description: string;
  relatedIds: string[];
}

export interface CartItem {
  productId: string;
  title: string;
  price: number;
  image: string;
  size: ProductSize;
  quantity: number;
}
