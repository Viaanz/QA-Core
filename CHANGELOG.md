# Changelog

## Simplify changelog header

2026-12-23 20:56 · Viaanz · [`7bf30aa`](https://github.com/Viaanz/QA-Core/commit/7bf30aaaabd65cd33d1798a4ba68ca40608f4f2c)

Changes: removes the note under the changelog title.

**Files:**

- modified: `scripts/changelog.py`

## Add automatic changelog

2026-12-23 20:53 · Viaanz · [`30f05f9`](https://github.com/Viaanz/QA-Core/commit/30f05f9d0404a38c8acbc7aa174c39024093641d)

Changes: first commit, sets up the repository structure.
Introduces: a workflow that records the description and file list of every commit in CHANGELOG.md after each push to main, and a README with a commit description template.

**Files:**

- added: `.github/workflows/changelog.yml`
- added: `README.md`
- added: `scripts/changelog.py`
