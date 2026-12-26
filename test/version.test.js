import { test } from "node:test";
import assert from "node:assert/strict";
import { newest } from "../src/version.js";

test("newest picks the higher version", () => {
  assert.equal(newest("1.2.3", "1.10.0"), "1.10.0");
});

test("newest refuses an invalid version", () => {
  assert.throws(() => newest("1.2", "1.0.0"), /invalid version/);
});

test("newest returns either argument when both versions are equal", () => {
  assert.equal(newest("2.0.0", "2.0.0"), "2.0.0");
});
