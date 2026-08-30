import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ContactPage } from "@/pages/Contact";
import { renderWithClient } from "@/test/render";

const submitInquiry = vi.fn();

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
      submitInquiry: submitInquiry,
      subscribeNewsletter: vi.fn(),
    },
  }),
}));

// Radix Select renders its options in a portal that does not appear in jsdom,
// so the category dropdown cannot be opened there. Mock the select primitives
// with a native <select> so the form's submission logic is exercised reliably.
vi.mock("@/components/ui/select", () => ({
  Select: ({
    value,
    onValueChange,
    children,
  }: {
    value?: string;
    onValueChange?: (value: string) => void;
    children?: ReactNode;
  }) => (
    <select
      data-testid="category-select"
      value={value}
      onChange={(event) => onValueChange?.(event.target.value)}
    >
      {children}
    </select>
  ),
  SelectTrigger: ({ children }: { children?: ReactNode }) => <>{children}</>,
  SelectValue: () => null,
  SelectContent: ({ children }: { children?: ReactNode }) => <>{children}</>,
  SelectItem: ({
    value,
    children,
  }: {
    value: string;
    children?: ReactNode;
  }) => <option value={value}>{children}</option>,
}));

describe("ContactPage", () => {
  beforeEach(() => {
    submitInquiry.mockReset();
    submitInquiry.mockResolvedValue({
      id: 1n,
      name: "Ada Lovelace",
      email: "ada@example.com",
      message: "Distributor inquiry",
      category: { Distributor: null },
      createdAt: 0n,
    });
  });

  it("submits a Distributor inquiry and shows success feedback", async () => {
    const user = userEvent.setup();
    renderWithClient(<ContactPage />);

    await user.selectOptions(screen.getByRole("combobox"), "Distributor");
    await user.type(screen.getByLabelText("Name"), "Ada Lovelace");
    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.type(screen.getByLabelText("Message"), "Distributor inquiry");

    await user.click(screen.getByRole("button", { name: "Send Inquiry" }));

    await waitFor(() => {
      expect(submitInquiry).toHaveBeenCalledWith(
        "Distributor",
        "Ada Lovelace",
        "ada@example.com",
        "Distributor inquiry",
      );
    });
    expect(
      await screen.findByText(/your inquiry has been received/i),
    ).toBeInTheDocument();
  });

  it("does not submit while required fields are empty", async () => {
    const user = userEvent.setup();
    renderWithClient(<ContactPage />);
    const submit = screen.getByRole("button", { name: "Send Inquiry" });
    expect(submit).toBeDisabled();
    await user.click(submit);
    expect(submitInquiry).not.toHaveBeenCalled();
  });

  it("renders the distillery address card with the Goa location", () => {
    renderWithClient(<ContactPage />);
    expect(
      screen.getByRole("heading", { name: "Our Distillery" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Plot No. 195, Kundaim Industrial Estate"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Ponda, South Goa, GA – 403115"),
    ).toBeInTheDocument();
    expect(screen.getByText("India")).toBeInTheDocument();
  });

  it("links the Instagram social handle from the social card", () => {
    renderWithClient(<ContactPage />);
    const instagram = screen.getByText("@eston.roman");
    expect(instagram.closest("a")).toHaveAttribute(
      "href",
      "https://www.instagram.com/eston.roman",
    );
  });

  it("shows the contact email as a mailto link", () => {
    renderWithClient(<ContactPage />);
    const emailLink = screen.getByText("estonroman24@gmail.com");
    expect(emailLink.closest("a")).toHaveAttribute(
      "href",
      "mailto:estonroman24@gmail.com",
    );
  });
});
