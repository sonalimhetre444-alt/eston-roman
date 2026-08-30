import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { products } from "@/data/products";
import { SpiritsPage } from "@/pages/Spirits";

describe("SpiritsPage", () => {
  it("shows all flagship products in the catalog", () => {
    render(<SpiritsPage />);
    expect(products.length).toBeGreaterThanOrEqual(8);
    for (const product of products) {
      expect(screen.getByText(product.name)).toBeInTheDocument();
    }
  });

  it("shows tasting notes, ABV, and serve suggestions for each product", () => {
    render(<SpiritsPage />);
    for (const product of products) {
      expect(screen.getAllByText(`${product.abv} ABV`).length).toBeGreaterThan(
        0,
      );
      expect(screen.getAllByText(product.serve).length).toBeGreaterThan(0);
      for (const note of product.tastingNotes) {
        expect(screen.getAllByText(note).length).toBeGreaterThan(0);
      }
    }
  });

  it("opens a detail modal with full tasting notes, ABV, and serve", async () => {
    const user = userEvent.setup();
    render(<SpiritsPage />);
    const first = products[0];
    await user.click(
      screen.getByRole("button", { name: `View details for ${first.name}` }),
    );

    const dialog = screen.getByLabelText(`${first.name} details`);
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText("Tasting Notes")).toBeInTheDocument();
    expect(screen.getByText("ABV")).toBeInTheDocument();
    expect(screen.getByText("Serve")).toBeInTheDocument();
    expect(screen.getAllByText(first.abv).length).toBeGreaterThan(0);
    expect(screen.getAllByText(first.serve).length).toBeGreaterThan(0);
  });

  it("navigates between products in the detail modal with prev and next", async () => {
    const user = userEvent.setup();
    render(<SpiritsPage />);
    const first = products[0];
    const second = products[1];
    await user.click(
      screen.getByRole("button", { name: `View details for ${first.name}` }),
    );

    // Next advances to the second product.
    await user.click(screen.getByRole("button", { name: "Next" }));
    const secondDialog = screen.getByLabelText(`${second.name} details`);
    expect(secondDialog).toBeInTheDocument();
    expect(within(secondDialog).getByText(second.name)).toBeInTheDocument();

    // Prev returns to the first product.
    await user.click(screen.getByRole("button", { name: "Prev" }));
    const firstDialog = screen.getByLabelText(`${first.name} details`);
    expect(firstDialog).toBeInTheDocument();
    expect(within(firstDialog).getByText(first.name)).toBeInTheDocument();
  });
});
