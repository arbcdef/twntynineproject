export type Page = 'home' | 'portfolio' | 'services' | 'about' | 'contact';

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  number?: string;
  description?: string;
}

export interface Service {
  id: string;
  title: string;
  category: string;
  price: string;
  features: string[];
  image: string;
}
