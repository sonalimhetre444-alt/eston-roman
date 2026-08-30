import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Analytics } from "@vercel/analytics/react";

import { Layout } from "@/components/Layout";
import { AboutPage } from "@/pages/About";
import { ContactPage } from "@/pages/Contact";
import { FindInGoaPage } from "@/pages/FindInGoa";
import { HomePage } from "@/pages/Home";
import { NewsPage } from "@/pages/News";
import { SpiritsPage } from "@/pages/Spirits";

const rootRoute = createRootRoute({
  component: Layout,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const spiritsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/spirits",
  component: SpiritsPage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});

const findInGoaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/find-in-goa",
  component: FindInGoaPage,
});

const newsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/news",
  component: NewsPage,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  spiritsRoute,
  aboutRoute,
  contactRoute,
  findInGoaRoute,
  newsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Analytics />
    </>
  );
}
