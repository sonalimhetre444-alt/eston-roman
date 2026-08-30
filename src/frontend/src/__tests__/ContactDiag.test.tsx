import { screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { ContactPage } from "@/pages/Contact";
import { renderWithClient } from "@/test/render";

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
      subscribeNewsletter: vi.fn(),
    },
  }),
}));

// Radix Select renders its options in a portal that does not appear in jsdom,
// so mock the select primitives with a native <select> to inspect the options.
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

describe("ContactPage category select", () => {
  it("shows all four category options", () => {
    renderWithClient(<ContactPage />);
    const select = screen.getByRole("combobox");
    const options = Array.from(select.querySelectorAll("option")).map(
      (option) => option.textContent,
    );
    expect(options).toEqual([
      "Distributor Partnerships",
      "Retail Inquiries",
      "Media & Press",
      "General Feedback",
    ]);
  });
});
