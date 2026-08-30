export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  readTime: string;
}

export const news: NewsArticle[] = [
  {
    id: "mandrem-gold-launch",
    title: "Mandrem Gold: The Story of Our First Single Malt",
    date: "2026-08-12",
    category: "Distillery",
    excerpt:
      "From a single copper still on the Mandrem coast to a bottle of golden single malt — the journey behind our flagship expression.",
    readTime: "6 min read",
  },
  {
    id: "coastal-aging",
    title: "How Goa's Coastal Air Shapes Our Spirits",
    date: "2026-07-28",
    category: "Craft",
    excerpt:
      "Humidity, salt, and tropical warmth — the quiet forces that give Eston Roman spirits their distinctive character.",
    readTime: "5 min read",
  },
  {
    id: "botanicals-of-goa",
    title: "The Botanicals of Goa: Foraging Our Gin's Soul",
    date: "2026-07-02",
    category: "Ingredients",
    excerpt:
      "We walk the Anjuna coastline to gather the citrus, pepper, and coastal herbs that define our dry gin.",
    readTime: "4 min read",
  },
  {
    id: "responsible-sipping",
    title: "Sipping Slowly: A Guide to Mindful Tasting",
    date: "2026-06-15",
    category: "Journal",
    excerpt:
      "The art of tasting is patience. A gentle guide to savouring our spirits — and always, always drinking responsibly.",
    readTime: "3 min read",
  },
];
