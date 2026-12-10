// Only build inputs may label this artifact. Never fetch main or infer a SHA at startup.
export function buildRelease(explicit, sourceCommit) {
  const supplied = [explicit, sourceCommit].filter(value => value !== undefined && value !== "");
  if (!supplied.length) return null;
  if (supplied.some(value => typeof value !== "string" || !/^[0-9a-f]{40}$/.test(value) || /^0+$/.test(value))) {
    throw new Error("Expected a full build commit SHA");
  }
  if (new Set(supplied).size !== 1) throw new Error("Conflicting build commit SHAs");
  return supplied[0];
}
