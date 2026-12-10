import { describe, expect, test } from "bun:test";
import { chooseReleaseSha, validReleaseSha } from "../src/lib/release-sha-build";

const envSha = "1111111111111111111111111111111111111111";
const gitSha = "2222222222222222222222222222222222222222";

describe("release SHA build resolution", () => {
  test("prefers an explicit exact SHA", () => {
    expect(chooseReleaseSha(envSha, gitSha)).toBe(envSha);
  });

  test("falls back to the exact checkout SHA when env is absent", () => {
    expect(chooseReleaseSha(undefined, gitSha)).toBe(gitSha);
  });

  test("rejects invented, short or malformed values", () => {
    for (const value of [undefined, null, "", "main", "abc123", "Z".repeat(40), "1".repeat(39)]) {
      expect(validReleaseSha(value)).toBe(false);
    }
    expect(chooseReleaseSha("main", "not-a-sha")).toBeNull();
  });
});
