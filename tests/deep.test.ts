import { test } from "node:test";
import assert from "node:assert/strict";
import { deepClone, deepMerge, flatten, unflatten } from "../src/utils/deep.ts";

test("deepClone copies nested objects, arrays, dates and maps", () => {
  const src = { a: [1, { b: 2 }], when: new Date(0), m: new Map([["k", { v: 1 }]]) };
  const copy = deepClone(src);
  assert.deepEqual(copy, src);
  assert.notEqual(copy.a[1], src.a[1]);
  assert.notEqual(copy.m.get("k"), src.m.get("k"));
});

test("deepMerge merges nested keys and b wins on conflicts", () => {
  const merged = deepMerge({ db: { host: "localhost", port: 5432 }, debug: false }, { db: { port: 6543 }, debug: true });
  assert.deepEqual(merged, { db: { host: "localhost", port: 6543 }, debug: true });
});

test("flatten and unflatten round trip", () => {
  const obj = { user: { name: "muffi", school: { name: "ucsd", college: "sixth" } }, tags: ["cs"] };
  const flat = flatten(obj);
  assert.deepEqual(flat, { "user.name": "muffi", "user.school.name": "ucsd", "user.school.college": "sixth", tags: ["cs"] });
  assert.deepEqual(unflatten(flat), obj);
});
