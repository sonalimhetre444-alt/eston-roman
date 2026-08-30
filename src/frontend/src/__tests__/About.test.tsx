import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AboutPage } from "@/pages/About";

describe("AboutPage", () => {
  it("renders the range showcase with all six real product photos", () => {
    render(<AboutPage />);
    const rangeImages = [
      { alt: "Jaipur Whisky bottle", src: "bottle-jaipur-whisky" },
      {
        alt: "Eston Roman Citrus Limon rum bottle",
        src: "bottle-citrus-limon",
      },
      { alt: "Eston Mango Chilli rum bottle", src: "bottle-mango-chilli-rum" },
      { alt: "Eston Mist Coffee Rum gift set", src: "bottle-eston-mist" },
      {
        alt: "Eston Molten Spice Cinnamon Whisky gift set",
        src: "bottle-molten-spice",
      },
      {
        alt: "Broken Heart Green Apple Vodka bottle",
        src: "bottle-broken-heart",
      },
    ];
    for (const expected of rangeImages) {
      const img = screen.getByRole("img", { name: expected.alt });
      expect(img).toHaveAttribute("src", expect.stringContaining(expected.src));
      expect(img.getAttribute("src")).toMatch(/^\/assets\/generated\/.+\.png$/);
    }
  });
});
