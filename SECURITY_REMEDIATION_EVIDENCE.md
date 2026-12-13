# Licensing and Repository Remediation Evidence — 2026-12-14

## Scope and disposition
This PR records repository structure, licensing clarity, and governance findings. Branch base: `main` at `7bcc7d4112cf0da64c280f2e69c6eb773013ae9c`.

## Evidence-backed findings

### CC-01 — License scope is ambiguous
- Evidence: [LICENSE](https://github.com/eibethsgm-oss/iBethSGM-Creative-Commons/blob/main/LICENSE) contains an MIT license.
- Repository identity and intended Creative Commons documentation purpose can lead readers to assume documentation is also licensed under MIT, or that all content has the same licensing terms.
- Required remediation: explicitly scope MIT to software/source code and add a separate CC BY 4.0 license for original documentation, with clear notices identifying what each license covers.

### CC-02 — Third-party provenance is not established by the top-level license
- Evidence: repository tree currently contains only three files.
- A top-level MIT license alone does not prove that all existing or imported material is owned by the repository maintainer or MIT-licensed.
- Required remediation: add a third-party notices file and document provenance for imported material before relicensing it.

### CC-03 — No automated validation observed
- Evidence: inspected repository tree contains no CI workflow or test suite.
- Required remediation: add license-header / SPDX and documentation-link validation, plus a lightweight CI workflow.

### CC-04 — Default branch is not protected
- Evidence: GitHub branch metadata for `main` reports `protected: false`.

## Intended licensing policy
- New source code: MIT.
- New original documentation: Creative Commons Attribution 4.0 International (CC BY 4.0).
- Existing third-party/original upstream material: preserve its actual license and attribution; do not assume MIT.

## Verification state
No license has been changed in this evidence-only PR. The ownership and provenance of existing content must be confirmed before applying new license notices.

## Acceptance criteria
1. File-level scope for MIT and CC BY 4.0 is explicit.
2. Third-party notices identify imported content and its actual terms.
3. No material is relicensed without authority.
4. Automated license/documentation checks pass.
5. `main` protection is verified.

## Safety
No license or source files on `main` were changed. No merge or deployment performed.
