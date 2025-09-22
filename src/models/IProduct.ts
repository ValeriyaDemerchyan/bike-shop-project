export interface IProduct {
  id: string;
  name: string;
  type: string;
  brand: string;
  price: number;
  oldPrice: number | null;
  rating: number;
  reviews: number;
  inStock: boolean;
  isNew: boolean;
  discount: number | null;
  specifications: {
    frameSize: string[];
    frameMaterial: string;
    suspension: string;
    wheelSize: number;
    speeds: number;
    weight: number;
    brakeType: string;
  };
  features: string[];
  image: string;
  description: string;
  category: string[];
}
