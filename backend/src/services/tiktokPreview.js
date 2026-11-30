const CACHE_MS = 60 * 60 * 1000;
const cache = new Map();

async function getTikTokPreview(url) {
  const cached = cache.get(url);
  if (cached && cached.expiresAt > Date.now()) return cached.data;

  let data = null;
  try {
    const res = await fetch(`https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`, {
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const json = await res.json();
      data = {
        thumbnailUrl: json.thumbnail_url || null,
        caption: json.title || null,
        author: json.author_name || null,
      };
    }
  } catch (err) {
    console.warn('TikTok oEmbed failed:', err.message);
  }

  cache.set(url, { data, expiresAt: Date.now() + (data ? CACHE_MS : 5 * 60 * 1000) });
  return data;
}

module.exports = { getTikTokPreview };
