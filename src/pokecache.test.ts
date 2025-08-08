import { Cache } from "./pokecache.js";
import { expect, test } from "vitest";

test.concurrent.each([
  {
    key: "https://example.com",
    val: "testdata",
    interval: 500, // 1/2 second
  },
  {
    key: "https://example.com/path",
    val: "moretestdata",
    interval: 1000, // 1 second
  },
  {
    key: "https://example.com/path",
    val: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed a convallis elit, non vulputate ex. Duis sed dolor vel turpis tempor sagittis. Fusce at nulla eu dui sollicitudin dapibus ac et urna. Morbi justo velit, aliquam vel ultrices non, aliquet facilisis enim. Mauris vel porttitor quam, vitae facilisis erat. Quisque finibus sodales est non hendrerit. Vivamus placerat pulvinar turpis, venenatis consequat dolor rhoncus non.",
    interval: 4000, // 10 seconds
  }
])("Test Caching $interval ms", async ({ key, val, interval }) => {
  const cache = new Cache(interval);

  cache.add(key, val);
  const cached = cache.get(key);
  if (cached) expect(cached.val).toBe(val);
  else expect(cached).not.toBeUndefined();

  await new Promise((resolve) => setTimeout(resolve, interval + 100));
  const reaped = cache.get(key);
  expect(reaped).toBe(undefined);

  cache.stopReapLoop();
});