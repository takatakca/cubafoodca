# Staged-media integrity gate — offline, no deployment

Companion to docs/COOLIFY_CONTABO_RELEASE_GATE_20261211.review.md (gate C). This tool only reads an explicitly supplied directory and the repository's pinned ten-file SHA-256 manifest. It does not fetch, copy, upload, activate, overwrite or recover media. It refuses symlinked target directories, symlinked/non-regular entries, missing files and altered bytes, and reports all ten individual outcomes. It detects common concurrent file changes; use a controlled, quiescent staging directory, not an untrusted writable filesystem. Public MIME/HTTP and actual serving paths remain separate acceptance checks.

From the approved checkout, after an authorized operator obtains the authentic originals (no substitution), run:

```sh
node scripts/verify-staged-field-media.mjs public/media/cubafood
# After a separately authorized build, or against the actual mounted media directory:
node scripts/verify-staged-field-media.mjs .output/public/media/cubafood
````

Both applicable invocations must end with 10/10 and exit zero. For a post-build volume, verify the actual controlled mount instead of assuming the source directory was served. Record expected release SHA and approved source separately, never secrets. An absent or invalid directory or any failed entry exits nonzero; fixture tests use synthetic bytes with a synthetic manifest only and do not prove recovery. The CLI always uses the real pinned manifest, so fixture bytes cannot certify the real media. After authorized publication run the existing public-media check and the four-job public evidence campaign. No merge/deploy is authorized by this tool.
