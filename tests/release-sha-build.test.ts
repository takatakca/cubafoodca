import { describe, expect, test } from "bun:test";
import { chooseReleaseSha, validReleaseSha } from "../src/lib/release-sha-build";

const envSha = "1111111111111111111111111111111111111111";
const gitSha = "2222222222222222222222222222222222222222";

describe("release SHA build resolution", () => {
  test("accepts a full provider SHA and requires agreement with a known checkout", () => {
    expect(chooseReleaseSha(envSha, null)).toBe(envSha);
    expect(chooseReleaseSha(undefined, null, envSha)).toBe(envSha);
    expect(chooseReleaseSha(envSha, envSha, envSha)).toBe(envSha);
    expect(() => chooseReleaseSha(envSha, gitSha)).toThrow(/Conflicting/);
    expect(() => chooseReleaseSha(undefined, gitSha, envSha)).toThrow(/Conflicting/);
  });

  test("falls back to the exact checkout SHA when env is absent", () => {
    expect(chooseReleaseSha(undefined, gitSha)).toBe(gitSha);
  });

  test("rejects invented, short or malformed values", () => {
    for (const value of [undefined, null, "", "main", "abc123", "Z".repeat(40), "1".repeat(39)]) {
      expect(validReleaseSha(value)).toBe(false);
    }
    expect(chooseReleaseSha(undefined, "0".repeat(40))).toBeNull();
    expect(() => chooseReleaseSha("main", gitSha)).toThrow(/full build commit/);
  });
});
