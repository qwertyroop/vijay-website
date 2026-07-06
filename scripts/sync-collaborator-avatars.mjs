import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const outDir = join(root, "public/assets/collaborators");
const collaboratorsPath = join(root, "src/data/collaborators.json");

const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

async function fetchProfileImageUrl(username) {
  const response = await fetch(`https://www.instagram.com/${username}/`, {
    headers: {
      "User-Agent": USER_AGENT,
      Accept: "text/html,application/xhtml+xml",
      "Accept-Language": "en-US,en;q=0.9",
      "Sec-Fetch-Dest": "document",
      "Sec-Fetch-Mode": "navigate",
      "Sec-Fetch-Site": "none",
    },
  });

  if (!response.ok) {
    throw new Error(`Instagram page returned ${response.status}`);
  }

  const html = await response.text();
  const ogImageMatch = html.match(/property="og:image" content="([^"]+)"/);

  if (ogImageMatch) {
    return ogImageMatch[1].replace(/&amp;/g, "&");
  }

  const profilePicHdMatch = html.match(/"profile_pic_url_hd":"([^"]+)"/);
  if (profilePicHdMatch) {
    return profilePicHdMatch[1].replace(/\\u0026/g, "&");
  }

  const profilePicMatch = html.match(/"profile_pic_url":"([^"]+)"/);
  if (profilePicMatch) {
    return profilePicMatch[1].replace(/\\u0026/g, "&");
  }

  const escapedHdMatch = html.match(/profile_pic_url_hd\\":\\"([^\\]+)\\"/);
  if (escapedHdMatch) {
    return escapedHdMatch[1].replace(/\\u0026/g, "&");
  }

  const escapedMatch = html.match(/profile_pic_url\\":\\"([^\\]+)\\"/);
  if (escapedMatch) {
    return escapedMatch[1].replace(/\\u0026/g, "&");
  }

  throw new Error("Profile image URL not found");
}

async function downloadAvatar(username) {
  const imageUrl = await fetchProfileImageUrl(username);
  const imageResponse = await fetch(imageUrl, {
    headers: { "User-Agent": USER_AGENT },
  });

  if (!imageResponse.ok) {
    throw new Error(`Image download returned ${imageResponse.status}`);
  }

  const buffer = Buffer.from(await imageResponse.arrayBuffer());
  const outPath = join(outDir, `${username}.jpg`);

  await writeFile(outPath, buffer);
  return outPath;
}

const collaborators = JSON.parse(
  await (await import("node:fs/promises")).readFile(collaboratorsPath, "utf8")
);

await mkdir(outDir, { recursive: true });

let failed = 0;

for (const person of collaborators) {
  try {
    const path = await downloadAvatar(person.username);
    console.log(`✓ ${person.name} -> ${path}`);
  } catch (error) {
    failed += 1;
    console.error(`✗ ${person.name} (${person.username}): ${error.message}`);
  }
}

if (failed > 0) {
  process.exitCode = 1;
}
