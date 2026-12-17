/* Byte-range support for the review videos on the Node host (Hostinger).

   Nitro's built-in static handler always answers with the whole file
   (HTTP 200) and runs before any app middleware. Browsers need HTTP 206
   partial responses to seek in a video, so without this, jumping to a
   chapter restarts the video from 0:00. Vercel's CDN handles ranges itself,
   so this only matters on the node-server build.

   Only /assets/<hashed-name>.mp4|webm with a Range header is handled here;
   every other request goes to Nitro unchanged. */

import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { Readable } from "node:stream";
import { fileURLToPath } from "node:url";
import { definePlugin } from "nitro";

const VIDEO_PATH = /^\/assets\/[A-Za-z0-9._-]+\.(mp4|webm)$/;
const TYPES: Record<string, string> = { mp4: "video/mp4", webm: "video/webm" };

// The plugin is bundled into .output/server/index.mjs; assets live in .output/public.
const PUBLIC_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "public");

function parseRange(header: string, size: number): [number, number] | null {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m || (m[1] === "" && m[2] === "")) return null;
  let start: number;
  let end: number;
  if (m[1] === "") {
    // Suffix range: the last N bytes.
    start = Math.max(0, size - Number(m[2]));
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1);
  }
  return start <= end && start < size ? [start, end] : null;
}

async function rangeResponse(req: Request): Promise<Response | null> {
  if (req.method !== "GET" && req.method !== "HEAD") return null;
  const range = req.headers.get("range");
  if (!range) return null;
  const { pathname } = new URL(req.url);
  const match = VIDEO_PATH.exec(pathname);
  if (!match) return null;

  const file = join(PUBLIC_DIR, pathname);
  let size: number;
  try {
    size = (await stat(file)).size;
  } catch {
    return null; // Not on disk: let Nitro answer (404).
  }

  const base = {
    "accept-ranges": "bytes",
    "content-type": TYPES[match[1]],
    "cache-control": "public, max-age=31536000, immutable",
    "x-content-type-options": "nosniff",
  };
  const bounds = parseRange(range, size);
  if (!bounds) {
    return new Response(null, {
      status: 416,
      headers: { ...base, "content-range": `bytes */${size}` },
    });
  }
  const [start, end] = bounds;
  const headers = {
    ...base,
    "content-range": `bytes ${start}-${end}/${size}`,
    "content-length": String(end - start + 1),
  };
  if (req.method === "HEAD") return new Response(null, { status: 206, headers });
  const body = Readable.toWeb(createReadStream(file, { start, end })) as ReadableStream;
  return new Response(body, { status: 206, headers });
}

export default definePlugin((nitroApp) => {
  const next = nitroApp.fetch;
  nitroApp.fetch = async (req: Request) => (await rangeResponse(req)) ?? next(req);
});
