import { PocketIc } from "@dfinity/pic";
import { afterAll, beforeAll, expect, it } from "vitest";

import { idlFactory } from "../../src/frontend/src/declarations/backend.did.js";
import type { _SERVICE } from "../../src/frontend/src/declarations/backend.did";

const PIC_URL = process.env.POCKET_IC_URL ?? "";
const BACKEND_WASM = process.env.BACKEND_WASM ?? "";

let pic: PocketIc | undefined;
let actor: _SERVICE;

beforeAll(async () => {
  pic = await PocketIc.create(PIC_URL);
  ({ actor } = await pic.setupCanister<_SERVICE>({ idlFactory, wasm: BACKEND_WASM }));
});

afterAll(async () => {
  await pic?.tearDown();
});

it("submits a Distributor inquiry without trapping", async () => {
  const contact = await actor.submitInquiry(
    { Distributor: null },
    "Ada Lovelace",
    "ada@example.com",
    "Interested in distributing in Goa.",
  );
  expect(contact).toMatchObject({
    name: "Ada Lovelace",
    email: "ada@example.com",
    message: "Interested in distributing in Goa.",
    category: { Distributor: null },
  });
  expect(typeof contact.id).toBe("bigint");
});

it("subscribes a newsletter email without trapping", async () => {
  const subscriber = await actor.subscribeNewsletter("cellar@example.com");
  expect(subscriber).toMatchObject({ email: "cellar@example.com" });
  expect(typeof subscriber.id).toBe("bigint");
});

it("round-trips a contact through the real canister via the OQL read path", async () => {
  await actor.submitInquiry(
    { Retail: null },
    "Grace Hopper",
    "grace@example.com",
    "Retail partnership inquiry.",
  );

  const result = await actor.execute(
    JSON.stringify({ start: "contact" }),
  );
  expect(result.hasMore).toBe(false);
  const rows = result.rows;
  expect(rows.length).toBeGreaterThan(0);
  const emails = rows.map((row) =>
    row.find((cell) => cell.name === "email")?.value,
  );
  expect(emails).toContainEqual({ text: "grace@example.com" });
});
