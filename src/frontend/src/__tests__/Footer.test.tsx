import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { Footer } from "@/components/Footer";
import { renderWithClient } from "@/test/render";

const subscribeNewsletter = vi.fn();

vi.mock("@/backend", () => ({
  ContactCategory: {
    Distributor: "Distributor",
    Retail: "Retail",
    General: "General",
    Media: "Media",
  },
  createActor: vi.fn(),
}));

vi.mock("@caffeineai/core-infrastructure", () => ({
  useActor: () => ({
    actor: {
      submitInquiry: vi.fn(),
      subscribeNewsletter: subscribeNewsletter,
    },
  }),
}));

vi.mock("@tanstack/react-router", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("@tanstack/react-router")>();
  return {
    ...actual,
    Link: ({
      to,
      children,
      ...props
    }: { to: string; children: ReactNode } & Record<string, unknown>) => (
      <a href={to} {...props}>
        {children}
      </a>
    ),
  };
});

describe("Footer", () => {
  beforeEach(() => {
    subscribeNewsletter.mockReset();
    subscribeNewsletter.mockResolvedValue({
      id: 1n,
      email: "a@b.com",
      createdAt: 0n,
    });
  });

  it("subscribes an email and shows success feedback", async () => {
    const user = userEvent.setup();
    renderWithClient(<Footer />);

    await user.type(
      screen.getByLabelText("Email address"),
      "cellar@example.com",
    );
    await user.click(screen.getByRole("button", { name: "Subscribe" }));

    await waitFor(() => {
      expect(subscribeNewsletter).toHaveBeenCalledWith("cellar@example.com");
    });
    expect(await screen.findByText("Welcome to the list.")).toBeInTheDocument();
  });

  it("links Instagram @eston.roman from the social area", () => {
    renderWithClient(<Footer />);
    const instagram = screen.getByText("@eston.roman");
    expect(instagram.closest("a")).toHaveAttribute(
      "href",
      "https://www.instagram.com/eston.roman",
    );
  });

  it("shows the contact email as a mailto link", () => {
    renderWithClient(<Footer />);
    const emailLink = screen.getByText("estonroman24@gmail.com");
    expect(emailLink.closest("a")).toHaveAttribute(
      "href",
      "mailto:estonroman24@gmail.com",
    );
  });

  it("renders the brand column with the Eston Roman name and tagline", () => {
    renderWithClient(<Footer />);
    expect(screen.getByText("ESTON ROMAN")).toBeInTheDocument();
    expect(
      screen.getByText(
        /A luxury contemporary Indian craft distillery from Goa/i,
      ),
    ).toBeInTheDocument();
  });

  it("renders all quick links to the site pages", () => {
    renderWithClient(<Footer />);
    const expectedLinks = [
      ["Home", "/"],
      ["Spirits", "/spirits"],
      ["About", "/about"],
      ["Contact", "/contact"],
      ["Find in Goa", "/find-in-goa"],
      ["News", "/news"],
    ];
    for (const [label, href] of expectedLinks) {
      const link = screen.getByRole("link", { name: label });
      expect(link).toHaveAttribute("href", href);
    }
  });
});
