export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  forSale: boolean;
  ownerId: number;
  owner?: { id: number; name: string };
}