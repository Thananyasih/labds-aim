# Releasing @aimthyy/lab-ds

Versions are managed with [Changesets](https://github.com/changesets/changesets).
The current stable release is `1.0.0` on the `latest` dist-tag. Publishing is
always done by hand by the owner; CI never publishes.

## 1. Add a changeset to each PR

Any PR that changes the published package adds a changeset:

```bash
npm run changeset
```

Pick the bump (`patch`, `minor`, `major`) and write the changelog line. Commit
the generated `.changeset/*.md` file with the PR.

## 2. Beta snapshot on develop (automatic)

After the **CI** workflow passes on a push to `develop`, the **Beta snapshot**
workflow (`.github/workflows/beta-snapshot.yml`) runs on a fresh checkout of
that commit:

1. Skips if `.changeset/` has no pending changesets.
2. In that checkout only, sets `snapshot.useCalculatedVersion: true` and
   `snapshot.prereleaseTemplate: "{tag}.<GITHUB_RUN_NUMBER>"` in
   `.changeset/config.json`.
3. Runs `npx changeset version --snapshot beta`.
4. Checks the version is `x.y.z-beta.N`, where `x.y.z` is the version the
   changesets calculate and `N` is the workflow's run number.
5. Builds the library, packs it, and uploads the `.tgz` as an artifact named
   `lab-ds-x.y.z-beta.N`.

Nothing is committed or pushed, so `develop` keeps its real version and its
pending changesets.

`workflow_run` triggers only work from workflow files on the default branch,
so the beta workflow starts running once it's merged to `main`.

## 3. Publish a beta by hand

Download the artifact from the workflow run (Actions → Beta snapshot → the
run → Artifacts), or with the GitHub CLI:

```bash
gh run list --workflow "Beta snapshot" --limit 5
```

```bash
gh run download <run-id> --dir beta
```

Publish the tarball under the `beta` dist-tag. `--tag beta` is required:
without it npm would move `latest` to the prerelease (recent npm versions
refuse to publish a prerelease without an explicit tag).

```bash
npm publish beta/lab-ds-*/aimthyy-lab-ds-*.tgz --tag beta --access public
```

Publishing the tarball doesn't run `prepublishOnly`; CI already type-checked,
linted, tested and built that exact commit.

## 4. Install and check the beta

```bash
npm install @aimthyy/lab-ds@beta
```

Check that `latest` still points to the stable release and `beta` to the new
snapshot:

```bash
npm view @aimthyy/lab-ds dist-tags
```

Expected: `{ latest: '1.0.0', beta: 'x.y.z-beta.N' }`. If `latest` moved by
mistake, put it back:

```bash
npm dist-tag add @aimthyy/lab-ds@1.0.0 latest
```

## 5. Stable release

Stable releases still follow the existing flow: on a release branch, run
`npm run changeset -- version` to apply the pending changesets (bumps
`packages/ui/package.json` and writes `packages/ui/CHANGELOG.md`), open a PR
into `main`, and once it merges, publish from `packages/ui` with
`npm publish` (npm runs `prepublishOnly` first).
