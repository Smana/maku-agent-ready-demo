import { test } from "node:test";
import assert from "node:assert/strict";
import { newest, oldest } from "../src/version.js";

test("newest picks the higher version", () => {
  assert.equal(newest("1.2.3", "1.10.0"), "1.10.0");
});

test("newest compares versions as numbers, not as text", () => {
  assert.equal(newest("1.10.0", "1.9.0"), "1.10.0");
});

test("newest refuses an invalid version", () => {
  assert.throws(() => newest("1.2", "1.0.0"), /invalid version/);
});

test("oldest picks the lower version", () => {
  assert.equal(oldest("1.2.3", "1.10.0"), "1.2.3");
});

test("oldest returns the first version when equal", () => {
  assert.equal(oldest("1.9.0", "1.9.0"), "1.9.0");
});

test("oldest refuses an invalid version", () => {
  assert.throws(() => oldest("1.2", "1.0.0"), /invalid version/);
});
