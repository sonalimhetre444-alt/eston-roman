import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { products } from "@/data/products";
import { HomePage } from "@/pages/Home";

function renderHome() {
  const rootRoute = createRootRoute();
  const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: HomePage,
  });
  const routeTree = rootRoute.addChildren([homeRoute]);
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  return render(<RouterProvider router={router} />);
}

describe("HomePage", () => {
  it("renders the hero with the primary headline and explore CTA", async () => {
    renderHome();
    expect(
      await screen.findByRole("heading", { name: "Elevate Your Spirits" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Explore Our Spirits/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Find in Goa/ }),
    ).toBeInTheDocument();
  });

  it("renders a featured spirits card for every product in the catalog", async () => {
    renderHome();
    await screen.findByText(products[0].name);
    for (const product of products) {
      expect(screen.getByText(product.name)).toBeInTheDocument();
    }
  });

  it("renders the brand story pillars", async () => {
    renderHome();
    expect(
      await screen.findByRole("heading", {
        name: /A Legacy of Artisanal Craft/,
      }),
    ).toBeInTheDocument();
    // "Artisanal Craft" appears both in the section heading and as a pillar.
    expect(screen.getAllByText("Artisanal Craft").length).toBeGreaterThan(0);
    expect(screen.getByText("Goan Heritage")).toBeInTheDocument();
    expect(screen.getByText("Modern Innovation")).toBeInTheDocument();
  });

  it("hero showcases the enhanced real product imagery", async () => {
    renderHome();
    await screen.findByRole("heading", { name: "Elevate Your Spirits" });
    // The hero showcases three real enhanced bottles from the asset library.
    const heroImages = [
      {
        alt: "Eston Roman Citrus Limon rum bottle",
        src: "bottle-citrus-limon",
      },
      { alt: "Jaipur Whisky bottle", src: "bottle-jaipur-whisky" },
      { alt: "Eston Mango Chilli rum bottle", src: "bottle-mango-chilli-rum" },
    ];
    for (const expected of heroImages) {
      const img = screen.getByRole("img", { name: expected.alt });
      expect(img).toHaveAttribute("src", expect.stringContaining(expected.src));
      expect(img.getAttribute("src")).toMatch(/^\/assets\/generated\/.+\.png$/);
    }
  });
});
