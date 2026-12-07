/**
 * YouTube channel helpers + live feed loader for the clinic gallery.
 * Videos are pulled from the public Atom feed so new uploads appear
 * without editing this file. The curated list is only a fallback.
 */

export const youtubeChannel = {
  handle: "@kidsdoctorshilpa",
  label: "Tiny Totz Kids Clinic on YouTube",
  url: "https://www.youtube.com/@kidsdoctorshilpa",
  channelId: "UCBWKIL-gjQALZ1YmfmNxQEg",
} as const;

export type YoutubeVideo = {
  id: string;
  title: string;
  /** Short display title without hashtags or emoji noise */
  label: string;
};

/** Used only if the live feed cannot be fetched at build/request time. */
const youtubeVideosFallback: YoutubeVideo[] = [
  {
    id: "guxRwnkJLNo",
    title: "Is Your Baby Getting Enough Breast Milk? Know the Signs!",
    label: "Breast milk feeding signs",
  },
  {
    id: "lcRlpDVAHYQ",
    title: "Diwali Fireworks & Burn Safety — 5 Tips Every Parent Should Know",
    label: "Diwali burn safety",
  },
  {
    id: "9PKivsjumPk",
    title: "Diwali & Kids’ Wheezing: 3 Tips Every Parent Must Know",
    label: "Diwali wheezing tips",
  },
  {
    id: "cYF4JrljGuc",
    title: "5 Habits That Can Help Relieve Toddler Constipation",
    label: "Toddler constipation habits",
  },
  {
    id: "Jt_lS3Dfoh4",
    title: "5 Foods That Can Support Your Child’s Memory & Brain Development",
    label: "Foods for brain development",
  },
  {
    id: "sI1ebzOoGL8",
    title: "Does Your Baby Keep Pulling Their Ears? Is It Normal or Abnormal?",
    label: "Baby ear pulling",
  },
  {
    id: "qbNL3Y6cG8U",
    title: "Do You Force Your Child to Eat? Here's Why You Should Stop",
    label: "Stop forcing meals",
  },
  {
    id: "3y7c8_xB1iA",
    title: "Does Your Child Snore at Night? When Should You Be Concerned?",
    label: "Child snoring concerns",
  },
];

const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${youtubeChannel.channelId}`;
const REVALIDATE_SECONDS = 60 * 60; // hourly
const DEFAULT_LIMIT = 8;

function decodeXml(value: string) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function videoLabel(title: string) {
  const cleaned = title
    .replace(/#[\w'-]+/g, "")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^[\s|•\-–—]+|[\s|•\-–—]+$/g, "")
    .replace(/[!?.]+$/g, "")
    .trim();

  if (!cleaned) return title.slice(0, 64).trim();
  return cleaned.length > 72 ? `${cleaned.slice(0, 69).trimEnd()}…` : cleaned;
}

function parseYoutubeFeed(xml: string, limit: number): YoutubeVideo[] {
  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)];
  const videos: YoutubeVideo[] = [];

  for (const match of entries) {
    const entry = match[1];
    const id =
      entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim() ??
      entry.match(/<id>yt:video:([^<]+)<\/id>/)?.[1]?.trim();
    const rawTitle = entry.match(/<title[^>]*>([^<]*)<\/title>/)?.[1]?.trim();
    if (!id || !rawTitle) continue;

    const title = decodeXml(rawTitle);
    videos.push({ id, title, label: videoLabel(title) });
    if (videos.length >= limit) break;
  }

  return videos;
}

export async function getYoutubeVideos(
  limit = DEFAULT_LIMIT,
): Promise<YoutubeVideo[]> {
  try {
    const res = await fetch(FEED_URL, {
      next: { revalidate: REVALIDATE_SECONDS },
      headers: { Accept: "application/atom+xml,application/xml,text/xml" },
    });
    if (!res.ok) return youtubeVideosFallback.slice(0, limit);

    const xml = await res.text();
    const videos = parseYoutubeFeed(xml, limit);
    return videos.length ? videos : youtubeVideosFallback.slice(0, limit);
  } catch {
    return youtubeVideosFallback.slice(0, limit);
  }
}

export function youtubeWatchUrl(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}

export function youtubeEmbedUrl(id: string) {
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
}

export function youtubeThumbUrl(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}
