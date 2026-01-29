
export interface Dish {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  tag?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  initials: string;
  text: string;
  rating: number;
}

export interface MenuItem {
  name: string;
}

export interface DailyMenu {
  date: string;
  primeros: MenuItem[];
  segundos: MenuItem[];
  price: string;
  includes: string;
}
