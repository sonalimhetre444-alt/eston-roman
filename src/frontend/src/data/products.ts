export interface Product {
  id: string;
  name: string;
  type: string;
  tastingNotes: string[];
  abv: string;
  serve: string;
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: "jaipur-whisky",
    name: "Jaipur Whisky",
    type: "Premium Blended Whisky",
    tastingNotes: ["Rich Oak", "Smooth Malt", "Refined Finish"],
    abv: "42.8%",
    serve: "Neat, or on the rocks",
    image: "/assets/generated/bottle-jaipur-whisky.dim_600x800.png",
    description:
      "A premium blended whisky marrying Indian malt with traditional Scotch profiles — rich, smooth oak with a subtle malt warmth and a refined finish.",
  },
  {
    id: "mystique-grain-whisky",
    name: "Mystique Premium Grain Whisky",
    type: "Premium Grain Whisky",
    tastingNotes: ["Clean Grain", "Mild Sweetness", "Balanced"],
    abv: "40%",
    serve: "Highball, on the rocks, or classic cocktail mixers",
    image: "/assets/generated/bottle-mystique-grain.dim_600x800.png",
    description:
      "A balanced, approachable grain whisky with a clean grain profile and a gentle, mild sweetness — the versatile heart of the Eston Roman range.",
  },
  {
    id: "eston-citrus-limon",
    name: "Eston Citrus Limon",
    type: "Flavored Craft Spirit / Citrus Infusion",
    tastingNotes: ["Fresh Zest", "Crisp Citrus", "Refreshing"],
    abv: "37.5%",
    serve: "Tonic water, spritz, or chilled shots",
    image: "/assets/generated/bottle-citrus-limon.dim_600x800.png",
    description:
      "A bright, zesty lemon-infused craft spirit with a crisp citrus mouthfeel and a refreshing finish — sunshine in a glass.",
  },
  {
    id: "mango-chilli-rum",
    name: "Mango Chilli Rum",
    type: "Flavored Tropical Rum",
    tastingNotes: ["Sun-Ripened Mango", "Spicy Chilli", "Tropical"],
    abv: "40%",
    serve: "Summer cocktails, spicy daiquiri, or ginger ale",
    image: "/assets/generated/bottle-mango-chilli-rum.dim_600x800.png",
    description:
      "Sweet, sun-ripened tropical mango balanced by a subtle spicy chilli kick — a bold, sun-drenched tropical rum.",
  },
  {
    id: "eston-roman-brandy",
    name: "Eston Roman Premium Brandy",
    type: "Smooth Aged Brandy",
    tastingNotes: ["Deep Fruit", "Rich Caramel", "Velvety"],
    abv: "40%",
    serve: "Snifter / classic nightcap",
    image: "/assets/generated/bottle-brandy.dim_600x800.png",
    description:
      "A smooth, aged brandy with deep fruit undertones and rich caramel, finishing with a velvety warmth — the classic evening nightcap.",
  },
  {
    id: "eston-mist-coffee-rum",
    name: "Eston Mist Coffee Rum",
    type: "Premium Coffee Flavoured Rum",
    tastingNotes: ["Roasted Coffee", "Rich Cocoa", "Smooth Finish"],
    abv: "40%",
    serve: "Over ice, coffee cocktails, or a slow sipper",
    image: "/assets/generated/bottle-eston-mist.dim_600x800.png",
    description:
      "A premium coffee-flavoured rum that marries the warmth of roasted coffee with a smooth, rich rum base — a luxurious gift set with a branded glass, crafted to be savoured slowly.",
  },
  {
    id: "eston-molten-spice",
    name: "Eston Molten Spice Cinnamon Whisky",
    type: "Natural Cinnamon Whisky",
    tastingNotes: ["Warm Cinnamon", "Baked Spice", "Fiery Finish"],
    abv: "37%",
    serve: "Neat, on the rocks, or a spiced highball",
    image: "/assets/generated/bottle-molten-spice.dim_600x800.png",
    description:
      "A natural cinnamon-flavoured whisky with a bold, molten spice character — presented as a gift set with etched shot glasses and a burnt-edge presentation box that mirrors its fiery soul.",
  },
  {
    id: "broken-heart-green-apple",
    name: "Broken Heart Green Apple Vodka",
    type: "Green Apple Classic Vodka",
    tastingNotes: ["Crisp Apple", "Fresh Zest", "Clean Finish"],
    abv: "40%",
    serve: "Chilled shots, apple martini, or sparkling mixers",
    image: "/assets/generated/bottle-broken-heart.dim_600x800.png",
    description:
      "A crisp, refreshing green apple vodka in a frosted bottle — bright orchard fruit balanced by a clean, smooth vodka base, finished with a playful broken-heart signature.",
  },
];
