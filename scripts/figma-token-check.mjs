/**
 * Safe check: does not print the token. Run: npm run figma:check-token
 */
const t = process.env.FIGMA_ACCESS_TOKEN?.trim();

if (!t) {
  console.error('FIGMA_ACCESS_TOKEN is missing or empty.');
  console.error('Add it to .env (copy from .env.example). One line: FIGMA_ACCESS_TOKEN=your_token');
  process.exit(1);
}

if (t.startsWith('ghp_') || t.startsWith('github_pat_')) {
  console.error('Wrong token type: this value looks like a GitHub token.');
  console.error('Create a Personal Access Token in Figma (Settings → Security), not GitHub.');
  process.exit(1);
}

if (/\s/.test(t)) {
  console.error('Token contains whitespace — use a single line with no spaces around = in .env');
  process.exit(1);
}

console.log(
  `OK: FIGMA_ACCESS_TOKEN is set (length ${t.length}). If publish still returns 403, regenerate the token in Figma and ensure scopes include Code Connect (Write) and File content (Read).`,
);
