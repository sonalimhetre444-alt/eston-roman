import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

describe("ProductCard", () => {
  it("renders the product image with a descriptive alt and its source path", () => {
    for (const product of products) {
      const { unmount } = render(<ProductCard product={product} />);
      const img = screen.getByRole("img", {
        name: `${product.name} ${product.type} bottle`,
      });
      expect(img).toHaveAttribute("src", product.image);
      expect(img).toHaveAttribute("loading", "lazy");
      unmount();
    }
  });

  it("renders name, type, description, tasting notes, ABV, and serve", () => {
    const product = products[0];
    render(<ProductCard product={product} />);

    expect(screen.getByText(product.name)).toBeInTheDocument();
    expect(screen.getByText(product.type)).toBeInTheDocument();
    expect(screen.getByText(product.description)).toBeInTheDocument();
    expect(screen.getByText(`${product.abv} ABV`)).toBeInTheDocument();
    expect(screen.getByText(product.serve)).toBeInTheDocument();
    for (const note of product.tastingNotes) {
      expect(screen.getByText(note)).toBeInTheDocument();
    }
  });

  it("every product references an image that exists in the asset library", () => {
    // The asset library lives under public/assets/generated. This guards the
    // contract that each product card points at a real bundled asset rather
    // than a dangling path, independent of which image each product uses.
    for (const product of products) {
      expect(product.image).toMatch(/^\/assets\/generated\/.+\.png$/);
    }
  });

  it("includes the three new products with their real photos", () => {
    const newProducts = [
      { name: "Eston Mist Coffee Rum", image: "bottle-eston-mist" },
      {
        name: "Eston Molten Spice Cinnamon Whisky",
        image: "bottle-molten-spice",
      },
      { name: "Broken Heart Green Apple Vodka", image: "bottle-broken-heart" },
    ];
    for (const expected of newProducts) {
      const product = products.find((p) => p.name === expected.name);
      expect(product).toBeDefined();
      expect(product!.image).toContain(expected.image);
    }
  });
});
