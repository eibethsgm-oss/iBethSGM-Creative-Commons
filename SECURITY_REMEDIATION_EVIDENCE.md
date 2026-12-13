# Licensing and Repository Remediation Evidence — 2026-12-14

## Implemented in this PR
- Clarified that the existing MIT notice applies only to original source code authored for this repository.
- Added a separate `LICENSE-DOCUMENTATION` notice for original documentation under CC BY 4.0.
- Updated README licensing guidance to preserve third-party material under its original license and attribution.
- Added automated regression tests and a read-only licensing workflow.

## Regression evidence
- [Licensing Regression Tests run 49150609465](https://github.com/eibethsgm-oss/iBethSGM-Creative-Commons/actions/runs/49150609465): passed; 3 tests passed, 0 failed.

## Residual risks / required maintainer action
- Confirm ownership/provenance of existing and future content before applying file-level notices or redistributing imported material.
- The CC BY 4.0 file is a scoped license notice linking to the official legal code; it is not a copy of the full legal text.
- `main` branch protection remains a repository settings action.

## Safety
No existing third-party material was relicensed. No `main` changes, force-push, merge, or deployment performed.
