import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";

import { AgeGate } from "@/components/AgeGate";

const STORAGE_KEY = "eston-roman-age-verified";

describe("AgeGate", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("shows the age-gate on first entry with a Drink Responsibly notice", () => {
    render(<AgeGate />);
    expect(
      screen.getByText("Are you of legal drinking age?"),
    ).toBeInTheDocument();
    expect(screen.getByText("Drink Responsibly")).toBeInTheDocument();
    expect(screen.getByText("I am 18 / 21+")).toBeInTheDocument();
    expect(screen.getByText("I am underage")).toBeInTheDocument();
  });

  it("confirming unlocks the site for the session", async () => {
    const user = userEvent.setup();
    render(<AgeGate />);
    await user.click(screen.getByText("I am 18 / 21+"));
    expect(
      screen.queryByText("Are you of legal drinking age?"),
    ).not.toBeInTheDocument();
    expect(localStorage.getItem(STORAGE_KEY)).toBe("true");
  });

  it("declining blocks access", async () => {
    const user = userEvent.setup();
    render(<AgeGate />);
    await user.click(screen.getByText("I am underage"));
    expect(screen.getByText("We're Sorry")).toBeInTheDocument();
    expect(
      screen.getByText(/please return when you are of legal age/i),
    ).toBeInTheDocument();
    // The gate stays up and the site is not unlocked.
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it("skips the gate when already verified in this session", () => {
    localStorage.setItem(STORAGE_KEY, "true");
    render(<AgeGate />);
    expect(
      screen.queryByText("Are you of legal drinking age?"),
    ).not.toBeInTheDocument();
  });
});
