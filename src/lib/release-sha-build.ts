import { execFileSync } from "node:child_process";
import { lstatSync, realpathSync } from "node:fs";
import { join } from "node:path";
import { buildRelease } from "../../scripts/build-release.mjs";

export const UNVERIFIED_CHECKOUT = "unverified-checkout";

// null means a source archive with no local Git metadata; the sentinel means
// a checkout exists or was detected but cannot establish clean source identity.
export function inspectReleaseCheckout(cwd = process.cwd()): string | null {
  let metadataPresent = false;
  try {
    lstatSync(join(cwd, ".git"));
    metadataPresent = true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") return UNVERIFIED_CHECKOUT;
  }
  const git = (...args: string[]) =>
    execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  let root: string;
  try {
    root = git("rev-parse", "--show-toplevel");
  } catch {
    return metadataPresent ? UNVERIFIED_CHECKOUT : null;
  }
  try {
    if (realpathSync(root) !== realpathSync(cwd)) return UNVERIFIED_CHECKOUT;
    // Independently verified field media are not part of the source attestation.
    if (git("status", "--porcelain", "--untracked-files=normal", "--ignore-submodules=none", "--", ".", ":!public/media/cubafood")) {
      return UNVERIFIED_CHECKOUT;
    }
    const head = git("rev-parse", "HEAD");
    return validReleaseSha(head) ? head : UNVERIFIED_CHECKOUT;
  } catch {
    return UNVERIFIED_CHECKOUT;
  }
}

export function validReleaseSha(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{40}$/.test(value) && !/^0+$/.test(value);
}

export function chooseReleaseSha(explicit: string | undefined, gitHead: unknown, sourceCommit?: string): string | null {
  const configured = buildRelease(explicit, sourceCommit);
  if (gitHead === UNVERIFIED_CHECKOUT) {
    if (configured) throw new Error("Cannot attest a modified or unverified Git checkout");
    return null;
  }
  if (!validReleaseSha(gitHead)) return configured;
  if (configured && configured !== gitHead) throw new Error("Conflicting build commit SHAs");
  return configured ?? gitHead;
}
