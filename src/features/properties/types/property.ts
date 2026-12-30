interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  purpose: string;
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  areaUnit: string;
  city: string;
  community: string;
  address: string;
  latitude: number;
  longitude: number;
  images: string[];
  features: string[];
  furnishing: string;
  status: string;
  featured: boolean;
  agentId: string;
  createdAt: string;
  updatedAt: string;
}

export type { Property };
