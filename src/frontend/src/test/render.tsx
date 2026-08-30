import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { render } from "@testing-library/react";
import type { ReactElement } from "react";

const rootRoute = createRootRoute();

const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: "/" });
const spiritsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/spirits",
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
});
const findInGoaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/find-in-goa",
});
const newsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/news",
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  spiritsRoute,
  aboutRoute,
  contactRoute,
  findInGoaRoute,
  newsRoute,
]);

export function renderWithProviders(ui: ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  // RouterProvider renders the matched route itself and does not accept
  // children; the `ui` argument is retained for signature compatibility.
  void ui;
  return render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}

export function renderWithClient(ui: ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>,
  );
}
