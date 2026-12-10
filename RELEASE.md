# Release

1. `npm run check && npm test && npm pack --dry-run`
2. Bump every manifest `node scripts/check-versions.js` lists, commit on `main`, `git push origin main`.
3. `git tag v<version> && git push origin v<version>`. `publish.yml` re-validates, requires the commit on `origin/main`, and publishes the packed artifact to npm.
4. Verify the npm artifact and the tag. Never push release refs anywhere else. Never release from a dirty tree.

History of what changed lives in `git log`, not here.
