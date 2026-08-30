export interface Stockist {
  id: string;
  name: string;
  area: string;
  address: string;
  type: string;
}

export const stockists: Stockist[] = [
  {
    id: "panjim",
    name: "The Cellar Room",
    area: "Panjim",
    address: "31 Rua de Ourem, Fontainhas, Panjim, Goa 403001",
    type: "Boutique Spirits Store",
  },
  {
    id: "calangute",
    name: "Calangute Wine & Spirits",
    area: "Calangute",
    address: "Beach Road, Calangute, Goa 403516",
    type: "Premium Retail",
  },
  {
    id: "anjuna",
    name: "Anjuna Market Cellars",
    area: "Anjuna",
    address: "Market Lane, Anjuna, Goa 403509",
    type: "Craft Spirits Retail",
  },
  {
    id: "candolim",
    name: "Candolim Reserve",
    area: "Candolim",
    address: "Fort Aguada Road, Candolim, Goa 403515",
    type: "Luxury Hotel Bar & Retail",
  },
  {
    id: "margao",
    name: "Margao Fine Wines",
    area: "Margao",
    address: "Station Road, Margao, Goa 403601",
    type: "Fine Wine & Spirits",
  },
  {
    id: "baga",
    name: "Baga Beach House",
    area: "Baga",
    address: "Baga Beach Road, Baga, Goa 403516",
    type: "Beachside Bar & Retail",
  },
];
