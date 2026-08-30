import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import App from "@/App";

function renderApp() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>,
  );
}

// The full app renders the Footer, which uses useActor from
// @caffeineai/core-infrastructure. Its dist/config subpath does not resolve
// under Vitest, so mock the hook to keep the app's modules loadable.
vi.mock("@caffeineai/core-infrastructure", () => ({
  useActor: () => ({
    actor: {
      submitInquiry: vi.fn(),
      subscribeNewsletter: vi.fn(),
    },
  }),
}));

async function confirmAgeGate(user: ReturnType<typeof userEvent.setup>) {
  const confirm = await screen.findByText("I am 18 / 21+");
  await user.click(confirm);
}

describe("Site navigation", () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState({}, "", "/");
  });

  it("renders the home page on the default route without a blank screen", async () => {
    const user = userEvent.setup();
    renderApp();
    await confirmAgeGate(user);
    expect(
      await screen.findByRole("heading", { name: "Elevate Your Spirits" }),
    ).toBeInTheDocument();
  });

  it("reaches all six pages via the header navigation", async () => {
    const user = userEvent.setup();
    renderApp();
    await confirmAgeGate(user);

    const cases: Array<[string, RegExp]> = [
      ["Spirits", /Our Spirits/],
      ["About", /Crafting Modern Spirits with Indian Character/],
      ["Contact", /Contact & Distribution/],
      ["Find in Goa", /Find in Goa/],
      ["News", /News & Stories/],
    ];

    // The header nav is the persistent primary navigation; the footer also
    // lists the same links, so scope the click to the header nav.
    const headerNav = screen.getByRole("navigation", { name: "Primary" });

    for (const [label, heading] of cases) {
      await user.click(within(headerNav).getByRole("link", { name: label }));
      expect(
        await screen.findByRole("heading", { name: heading }),
      ).toBeInTheDocument();
    }
  });
});
