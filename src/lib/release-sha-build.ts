import { buildRelease } from "../../scripts/build-release.mjs";

export function validReleaseSha(value: unknown): value is string {
  return typeof value === "string" && /^[a-f0-9]{40}$/.test(value) && !/^0+$/.test(value);
}

export function chooseReleaseSha(explicit: string | undefined, gitHead: unknown, sourceCommit?: string): string | null {
  const configured = buildRelease(explicit, sourceCommit);
  if (!validReleaseSha(gitHead)) return configured;
  if (configured && configured !== gitHead) throw new Error("Conflicting build commit SHAs");
  return configured ?? gitHead;
}
