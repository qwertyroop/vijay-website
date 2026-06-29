import { NextResponse } from "next/server";

const CACHE_SECONDS = 60 * 60;

const INSTAGRAM_USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

async function fetchInstagramProfileImageUrl(
  username: string
): Promise<string | null> {
  const response = await fetch(`https://www.instagram.com/${username}/`, {
    headers: {
      "User-Agent": INSTAGRAM_USER_AGENT,
      Accept: "text/html,application/xhtml+xml",
      "Accept-Language": "en-US,en;q=0.9",
      "Sec-Fetch-Dest": "document",
      "Sec-Fetch-Mode": "navigate",
      "Sec-Fetch-Site": "none",
    },
    next: { revalidate: CACHE_SECONDS },
  });

  if (!response.ok) {
    return null;
  }

  const html = await response.text();
  const ogImageMatch = html.match(/property="og:image" content="([^"]+)"/);

  if (ogImageMatch) {
    return ogImageMatch[1].replace(/&amp;/g, "&");
  }

  const profilePicMatch = html.match(
    /"profile_pic_url_hd":"([^"]+)"|"profile_pic_url":"([^"]+)"/
  );

  if (!profilePicMatch) {
    return null;
  }

  return (profilePicMatch[1] ?? profilePicMatch[2]).replace(/\\u0026/g, "&");
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ username: string }> }
) {
  const { username } = await params;
  const sanitized = username.replace(/[^a-zA-Z0-9._]/g, "");

  if (!sanitized) {
    return new NextResponse(null, { status: 400 });
  }

  const imageUrl = await fetchInstagramProfileImageUrl(sanitized);

  if (!imageUrl) {
    return new NextResponse(null, { status: 404 });
  }

  const imageResponse = await fetch(imageUrl, {
    next: { revalidate: CACHE_SECONDS },
  });

  if (!imageResponse.ok) {
    return new NextResponse(null, { status: 502 });
  }

  const image = await imageResponse.arrayBuffer();

  return new NextResponse(image, {
    headers: {
      "Content-Type": imageResponse.headers.get("Content-Type") ?? "image/jpeg",
      "Cache-Control": `public, max-age=${CACHE_SECONDS}, stale-while-revalidate=86400`,
    },
  });
}
