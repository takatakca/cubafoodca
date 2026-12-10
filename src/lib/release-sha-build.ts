export function validReleaseSha(value: unknown): value is string {
  return typeof value === "string" && /^[a-f0-9]{40}$/.test(value);
}

export function chooseReleaseSha(explicit: unknown, gitHead: unknown): string | null {
  if (validReleaseSha(explicit)) return explicit;
  if (validReleaseSha(gitHead)) return gitHead;
  return null;
}
