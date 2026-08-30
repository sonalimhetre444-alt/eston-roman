import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// The generated backend bindings import `ExternalBlob` from
// @caffeineai/object-storage, whose `dist/blob` subpath does not resolve under
// Vitest's module graph. The bindings only ever use `ExternalBlob` as a type,
// so a minimal stub is enough to let the app's modules load in tests.
vi.mock("@caffeineai/object-storage", () => ({
  ExternalBlob: class ExternalBlob {},
}));

afterEach(() => {
  cleanup();
});

// jsdom does not implement pointer capture, which Radix UI Select relies on
// during pointer interactions. Polyfill the minimal surface so the select
// opens and closes normally under test.
if (typeof Element !== "undefined") {
  if (!Element.prototype.hasPointerCapture) {
    Element.prototype.hasPointerCapture = () => false;
  }
  if (!Element.prototype.setPointerCapture) {
    Element.prototype.setPointerCapture = () => {};
  }
  if (!Element.prototype.releasePointerCapture) {
    Element.prototype.releasePointerCapture = () => {};
  }
  if (!Element.prototype.scrollIntoView) {
    Element.prototype.scrollIntoView = () => {};
  }
}

// framer-motion's `whileInView`/viewport features require IntersectionObserver,
// which jsdom does not provide. Stub it so pages using motion render in tests.
if (typeof globalThis.IntersectionObserver === "undefined") {
  class IntersectionObserverStub {
    readonly root = null;
    readonly rootMargin = "";
    readonly thresholds = [];
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  globalThis.IntersectionObserver =
    IntersectionObserverStub as unknown as typeof IntersectionObserver;
}
