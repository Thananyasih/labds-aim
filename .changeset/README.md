# Changesets

Each Markdown file in this folder (other than this README) is a pending
changeset: a note that `@aimthyy/lab-ds` needs a release, the semver bump
(`patch`, `minor` or `major`) and a changelog line.

Add one in any PR that changes the published package:

```bash
npm run changeset
```

Pushes to `develop` build a beta snapshot from the pending changesets
(`.github/workflows/beta-snapshot.yml`). See `RELEASING.md` at the repo root.
