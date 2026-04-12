// lib/github.js
// Helper functions to read and write data.json via GitHub API

const GITHUB_TOKEN  = process.env.GITHUB_TOKEN;
const GITHUB_OWNER  = process.env.GITHUB_OWNER;
const GITHUB_REPO   = process.env.GITHUB_REPO;
const GITHUB_BRANCH = process.env.GITHUB_BRANCH || 'main';
const FILE_PATH     = 'public/data.json';

const BASE_URL = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${FILE_PATH}`;

const headers = {
  'Authorization': `Bearer ${GITHUB_TOKEN}`,
  'Accept': 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'Content-Type': 'application/json',
};

// ── Read data.json from GitHub ──
export async function readData() {
  const res = await fetch(`${BASE_URL}?ref=${GITHUB_BRANCH}`, { headers });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(`GitHub read failed: ${err.message}`);
  }
  const file = await res.json();
  const content = Buffer.from(file.content, 'base64').toString('utf-8');
  return {
    data: JSON.parse(content),
    sha: file.sha,   // needed for writing back
  };
}

// ── Write data.json to GitHub ──
export async function writeData(newData, sha) {
  const content = Buffer.from(JSON.stringify(newData, null, 2)).toString('base64');
  const res = await fetch(BASE_URL, {
    method: 'PUT',
    headers,
    body: JSON.stringify({
      message: 'dashboard: update data.json',
      content,
      sha,
      branch: GITHUB_BRANCH,
    }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(`GitHub write failed: ${err.message}`);
  }
  return await res.json();
}
