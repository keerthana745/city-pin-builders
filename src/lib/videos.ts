import { useMemo } from "react";
import { useSite } from "./site";
import { instagramLinks, youtubeLinks, youtubeTitles } from "./content";

export type VideoItem = {
  key: string;
  platform: "instagram" | "youtube";
  id: string;
  /** Canonical public URL on the platform. */
  url: string;
  /** Official embed URL (no autoplay params). */
  embed: string;
  title: string;
  tag: string;
};

/** Accepts any Instagram / YouTube link (tracking params are stripped). */
export function parseVideoUrl(raw: string): VideoItem | null {
  let u: URL;
  try {
    u = new URL(raw.trim());
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^www\./, "");
  if (host === "instagram.com") {
    const m = u.pathname.match(/^\/(reel|reels|p|tv)\/([\w-]+)/);
    if (!m) return null;
    const kind = m[1] === "reels" ? "reel" : m[1];
    const id = m[2] as string;
    const url = `https://www.instagram.com/${kind}/${id}/`;
    return {
      key: `ig:${id}`,
      platform: "instagram",
      id,
      url,
      embed: `${url}embed/`,
      title: kind === "p" ? "Instagram post" : "Instagram reel",
      tag: "Instagram",
    };
  }
  let id = "";
  let short = false;
  if (host === "youtu.be") id = u.pathname.slice(1);
  else if (host === "youtube.com" || host === "m.youtube.com") {
    if (u.pathname.startsWith("/shorts/")) {
      id = u.pathname.split("/")[2] ?? "";
      short = true;
    } else id = u.searchParams.get("v") ?? "";
  }
  if (!/^[\w-]{11}$/.test(id)) return null;
  return {
    key: `yt:${id}`,
    platform: "youtube",
    id,
    url: short ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`,
    embed: `https://www.youtube-nocookie.com/embed/${id}`,
    title: youtubeTitles[id] ?? "City Pin Builders on YouTube",
    tag: "YouTube",
  };
}

export const youtubeThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

function dedupe(items: (VideoItem | null | undefined)[]) {
  const seen = new Set<string>();
  const out: VideoItem[] = [];
  for (const i of items) {
    if (!i || seen.has(i.key)) continue;
    seen.add(i.key);
    out.push(i);
  }
  return out;
}

/** All videos: links in content.ts first, then anything added in the admin dashboard. */
export function useVideoLibrary() {
  const { videos } = useSite();
  return useMemo(() => {
    const db = videos.map((v) => parseVideoUrl(v.url));
    const instagram = dedupe([
      ...instagramLinks.map(parseVideoUrl),
      ...db.filter((v) => v?.platform === "instagram"),
    ]);
    const youtube = dedupe([
      ...youtubeLinks.map(parseVideoUrl),
      ...db.filter((v) => v?.platform === "youtube"),
    ]);
    return { instagram, youtube };
  }, [videos]);
}
