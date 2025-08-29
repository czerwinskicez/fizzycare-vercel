/*
  Fetches the five site URLs, extracts asset links, resolves relative URLs,
  and writes ASSETS.md grouped by page.
*/

const urls = [
  'https://restoration-removing-charming-pre.trycloudflare.com/',
  'https://restoration-removing-charming-pre.trycloudflare.com/about/',
  'https://restoration-removing-charming-pre.trycloudflare.com/mission/',
  'https://restoration-removing-charming-pre.trycloudflare.com/services/',
  'https://restoration-removing-charming-pre.trycloudflare.com/contact/',
];

const exts = [
  '.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.ico', '.mp4', '.webm', '.pdf'
];

function isAsset(href) {
  if (!href || typeof href !== 'string') return false;
  const lower = href.split('?')[0].split('#')[0].toLowerCase();
  return exts.some(ext => lower.endsWith(ext));
}

function resolveUrl(base, candidate) {
  try {
    if (!candidate) return null;
    // ignore data URIs and mailto/tel
    if (candidate.startsWith('data:') || candidate.startsWith('mailto:') || candidate.startsWith('tel:')) {
      return null;
    }
    if (candidate.startsWith('//')) return 'https:' + candidate;
    return new URL(candidate, base).toString();
  } catch {
    return null;
  }
}

async function fetchText(u) {
  const res = await fetch(u, { headers: { 'User-Agent': 'asset-scraper/1.0' } });
  if (!res.ok) throw new Error(`Failed to fetch ${u}: ${res.status}`);
  return res.text();
}

function extractAssets(html, baseUrl) {
  const assets = new Set();
  const patterns = [
    /src\s*=\s*"([^"]+)"/gi,
    /href\s*=\s*"([^"]+)"/gi,
    /content\s*=\s*"([^"]+\.(?:png|jpe?g|gif|svg|webp|ico|mp4|webm|pdf))"/gi,
  ];
  for (const re of patterns) {
    let m;
    while ((m = re.exec(html)) !== null) {
      const value = m[1];
      if (!value) continue;
      const resolved = resolveUrl(baseUrl, value);
      if (resolved && isAsset(resolved)) assets.add(resolved);
    }
  }
  return Array.from(assets).sort();
}

async function main() {
  const results = [];
  for (const u of urls) {
    try {
      const html = await fetchText(u);
      const assets = extractAssets(html, u);
      results.push({ url: u, assets });
    } catch (e) {
      results.push({ url: u, assets: [], error: String(e) });
    }
  }

  let md = '# Static Assets to Download\n\n';
  for (const r of results) {
    md += `## ${r.url}\n`;
    if (r.error) md += `- Error: ${r.error}\n`;
    if (!r.assets || r.assets.length === 0) {
      md += '- (none found)\n\n';
      continue;
    }
    for (const a of r.assets) {
      md += `- ${a}\n`;
    }
    md += '\n';
  }

  const fs = await import('node:fs/promises');
  await fs.writeFile('ASSETS.md', md, 'utf8');
  console.log('Wrote ASSETS.md');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});


