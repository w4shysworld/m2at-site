/* =========================================================
   SEO BUILD STEP (runs automatically on Netlify, see netlify.toml)
   You never need to run or edit this. It reads products.js and makes:
   - item/<slug>.html   one page per product that Google can read
   - sitemap.xml        list of every page for Google
   - link-preview tags  photo + title when a link is shared
   - business details   address, hours and links for Google
   It only writes files on Netlify's copy of the site, not in GitHub.
   Run with --check to test it without writing anything.
   ========================================================= */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const BASE = "https://m2at.co.uk";
const CHECK = process.argv.includes("--check");

global.window = {};
require(path.join(ROOT, "products.js"));
const S = window.SITE;
const P = window.PRODUCTS || [];

const esc = (t) => String(t == null ? "" : t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const money = (n) => "£" + Number(n).toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 2 : 0 });
const short = (t, n = 155) => { t = String(t || "").replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : t; };
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const abs = (u) => (/^https?:/.test(u) ? u : BASE + "/" + String(u).replace(/^\//, ""));
const write = (rel, text) => { if (CHECK) return; const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); };
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const today = new Date().toISOString().slice(0, 10);

const DEFAULT_IMAGE = abs(S.homeImage || "images/logo.png");

// Google business details (shown on the home and about pages)
const business = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: S.name,
  url: BASE + "/",
  logo: abs("images/logo.png"),
  image: DEFAULT_IMAGE,
  email: S.email,
  description: "Curated vintage and archive clothing in Darwen: Stone Island, C.P. Company, Boneville, Massimo Osti pieces, vintage sportswear and terrace classics.",
  address: (() => {
    const parts = String(S.address || "").split(",").map((s) => s.trim());
    const pc = parts.pop() || "";
    const m = pc.match(/^(.*?)\s*([A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2})$/i);
    return {
      "@type": "PostalAddress",
      streetAddress: parts.slice(0, -1).join(", ") || parts[0] || "",
      addressLocality: m ? (m[1] || parts[parts.length - 1] || "") : parts[parts.length - 1] || "",
      postalCode: m ? m[2] : pc,
      addressCountry: "GB",
    };
  })(),
  sameAs: [S.instagram, S.googleProfile].filter(Boolean),
};
if (S.openingHours) business.openingHours = S.openingHours;

// link-preview tags for a page
const social = ({ title, description, url, image, type = "website", extra = "" }) => `
<meta property="og:site_name" content="${esc(S.name)}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(image)}">
<meta property="og:locale" content="en_GB">
<meta name="twitter:card" content="summary_large_image">${extra}`;

// ---------- 1. one page per product ----------
const template = read("product.html");
if (!template.includes('<meta charset="utf-8">') || !/<body data-page="product">/.test(template) || !/<section class="product" id="product"><\/section>/.test(template)) {
  throw new Error("product.html has changed shape; the SEO step needs updating");
}
const itemUrls = [];
let made = 0;
for (const p of P) {
  if (!p || !p.slug || !/^[a-z0-9-]+$/.test(p.slug)) { console.warn("Skipping product with a bad slug:", p && p.slug); continue; }
  const name = String(p.title || "").split(",")[0];
  const url = `${BASE}/item/${p.slug}`;
  const n = Array.isArray(p.images) ? p.images.length : p.images || 1;
  const images = Array.from({ length: n }, (_, i) => abs(`images/products/${p.slug}/${i + 1}.jpg`));
  const desc = short(`${p.sold ? "Sold. " : money(p.price) + ". "}${p.size ? "Size " + p.size + ". " : ""}${p.description || ""}`);
  const product = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.title,
    image: images,
    description: p.description || p.title,
    sku: p.slug,
    brand: p.brand ? { "@type": "Brand", name: p.brand } : undefined,
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "GBP",
      price: Number(p.price).toFixed(2),
      availability: p.sold ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      seller: { "@type": "Organization", name: S.name },
    },
  };
  const head = `<link rel="canonical" href="${url}">${social({
    title: `${name}${p.sold ? "" : " · " + money(p.price)}`,
    description: desc,
    url,
    image: images[0],
    type: "product",
    extra: p.sold ? "" : `\n<meta property="product:price:amount" content="${Number(p.price).toFixed(2)}">\n<meta property="product:price:currency" content="GBP">`,
  })}
<script type="application/ld+json">${json(product)}</script>`;
  // readable without JavaScript; app.js redraws it in full when the page loads
  const body = `<section class="product" id="product">
      <div class="gallery"><div class="main"><img src="images/products/${p.slug}/1.jpg" alt="${esc(p.title)}"></div></div>
      <div class="info"><p class="label">${esc(p.brand)}</p><h1>${esc(p.title)}</h1>
        <p class="price">${p.sold ? "Sold" : money(p.price)}</p>
        <p class="desc">${esc(p.description)}</p>
        <dl class="spec"><div><dt>Size</dt><dd>${esc(p.size)}</dd></div>${Object.entries(p.measurements || {}).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        <p class="cond">${esc(p.condition)}</p></div></section>`;
  const html = template
    .replace('<meta charset="utf-8">', '<meta charset="utf-8"><base href="/">')
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(name)} | ${esc(S.name)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`)
    .replace("</head>", head + "\n</head>")
    .replace('<body data-page="product">', `<body data-page="product" data-slug="${p.slug}">`)
    .replace('<section class="product" id="product"></section>', body);
  write(`item/${p.slug}.html`, html);
  itemUrls.push({ loc: url, img: images[0] });
  made++;
}

// ---------- 2. link-preview tags + business details on the normal pages ----------
const pages = fs.readdirSync(ROOT).filter((f) => f.endsWith(".html"));
const listed = { "index.html": "", "shop.html": "shop.html", "about.html": "about.html", "sell.html": "sell.html", "blog.html": "blog.html", "policies.html": "policies.html" };
for (const f of pages) {
  let html = read(f);
  if (html.includes('property="og:title"')) continue; // already done
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || S.name;
  const description = (html.match(/<meta name="description" content="([^"]*)">/) || [])[1] || "";
  const url = f in listed ? `${BASE}/${listed[f]}` : `${BASE}/${f}`;
  let add = social({ title: title.replace(/&amp;/g, "&"), description: description.replace(/&amp;/g, "&"), url, image: DEFAULT_IMAGE });
  if (f in listed) add = `\n<link rel="canonical" href="${url}">` + add;
  if (f === "index.html" || f === "about.html") add += `\n<script type="application/ld+json">${json(business)}</script>`;
  if (["order.html", "thanks.html", "product.html", "basket.html"].includes(f)) add += `\n<meta name="robots" content="noindex">`;
  write(f, html.replace("</head>", add + "\n</head>"));
}

// ---------- 3. sitemap ----------
const urls = [
  ...Object.values(listed).map((u) => ({ loc: `${BASE}/${u}` })),
  ...itemUrls,
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map((u) => `  <url><loc>${esc(u.loc)}</loc><lastmod>${today}</lastmod>${u.img ? `<image:image><image:loc>${esc(u.img)}</image:loc></image:image>` : ""}</url>`).join("\n")}
</urlset>
`;
write("sitemap.xml", sitemap);

console.log(`SEO step ${CHECK ? "checked" : "done"}: ${made} product pages, ${urls.length} sitemap entries, ${pages.length} pages tagged.`);
