(function () {
  const S = window.SITE, P = window.PRODUCTS || [];
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const money = (n) => "£" + Number(n).toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 2 : 0 });
  const img = (p, i = 1) => `images/products/${p.slug}/${i}.jpg`;
  // on the live site, photos are resized by Netlify's image CDN so phones don't download full-size originals
  const onLive = /(^|\.)m2at\.co\.uk$|\.netlify\.app$/.test(location.hostname);
  const sized = (src, w) => (onLive ? `/.netlify/images?url=/${src.replace(/^\//, "")}&w=${w}&q=75` : src);
  const brandSlug = (b) => String(b).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const live = P.filter((p) => !p.sold);
  // brands with their own page (made by scripts/build-seo.js): two or more pieces for sale
  const brandPages = new Set(Object.entries(live.reduce((m, p) => ((m[p.brand] = (m[p.brand] || 0) + 1), m), {})).filter(([, n]) => n >= 2).map(([b]) => b));
  const brandLink = (b) => (onLive && brandPages.has(b) ? `/brand/${brandSlug(b)}` : `shop.html?brand=${encodeURIComponent(b)}`);

  // announcement strip across the top of every page (set in products.js)
  if (S.banner && (!S.bannerUntil || new Date() <= new Date(S.bannerUntil + "T23:59:59"))) {
    const b = document.createElement("div");
    b.className = "announce";
    b.textContent = S.banner;
    document.body.prepend(b);
  }

  // visitor counter: Cloudflare Web Analytics, no cookies. Only runs on the real shop, once a token is set in products.js
  if (/^[a-f0-9]{32}$/i.test(S.visitorCounter || "") && /^(www\.)?m2at\.co\.uk$/.test(location.hostname)) {
    const c = document.createElement("script");
    c.type = "module";
    c.src = "https://static.cloudflareinsights.com/beacon.min.js";
    c.setAttribute("data-cf-beacon", JSON.stringify({ token: S.visitorCounter }));
    document.body.append(c);
  }

  // shared header + footer
  let page = document.body.dataset.page;
  const wantSold = new URLSearchParams(location.search).get("view") === "sold" || location.hash === "#sold";
  
  // basket: a list of product slugs kept in this browser. Switched on by SITE.basket,
  // or for testing in one browser with ?basket=on (and off again with ?basket=off)
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} },
  };
  const flag = new URLSearchParams(location.search).get("basket");
  if (flag === "on" || flag === "off") store.set("m2at-basket-test", flag === "on" ? "1" : null);
  const basketOn = !!S.basket || store.get("m2at-basket-test") === "1";
  let basket = [];
  try { basket = JSON.parse(store.get("m2at-basket") || "[]"); } catch (e) {}
  basket = basket.filter((s) => P.some((p) => p.slug === s && !p.sold && p.stripeLink)); // drop anything sold or removed
  const saveBasket = () => { store.set("m2at-basket", JSON.stringify(basket)); const c = $("#basket-count"); if (c) c.textContent = basket.length ? ` (${basket.length})` : ""; };
  if (page === "order" && new URLSearchParams(location.search).get("basket") === "paid") basket = [];
  saveBasket();

  const nav = [["shop", "shop.html", "Shop"], ["sell", "sell.html", "Sell"], ["about", "about.html", "About"], ["blog", "blog.html", "Blog"]];
  if (basketOn) nav.push(["basket", "basket.html", "Basket"]);
  if ($("#head")) $("#head").innerHTML = `<div class="wrap"><a class="logo" href="index.html"><img src="images/logo-mark.png" alt="Me to a Tee"><span>Vintage clothing · Darwen</span></a>
    <nav class="nav">${nav.map(([k, h, t]) => `<a href="${h}"${k === page || (k === "blog" && page === "post") ? ' aria-current="page"' : ""}>${t}${k === "basket" ? `<span id="basket-count">${basket.length ? ` (${basket.length})` : ""}</span>` : ""}</a>`).join("")}</nav></div>`;
  if ($("#foot")) $("#foot").innerHTML = `<div class="wrap">
    <form class="signup" name="newsletter" novalidate><label for="signup-email" class="label">New pieces go up most weeks. Get an email when they do</label>
      <div><input id="signup-email" type="email" name="email" placeholder="Your email" autocomplete="email" required><button class="btn" type="submit">Sign up</button></div>
      <p class="form-note" role="status"></p></form>
    <div class="foot-row"><div><a href="${S.instagram}">Instagram</a><a href="mailto:${S.email}">Email</a><a href="shop.html?view=sold#sold">Archive</a><a href="policies.html">Delivery &amp; returns</a></div>
    <p class="label">${esc(S.address)} · ${esc(S.hours)}</p></div></div>`;
  // newsletter sign-up goes to Netlify Forms (form "newsletter", defined in shop.html so Netlify spots it)
  document.querySelectorAll("form.signup").forEach((f) => f.addEventListener("submit", async (e) => {
    e.preventDefault();
    const note = f.querySelector(".form-note"), email = f.email.value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { note.textContent = "Please enter a valid email address."; return; }
    if (!onLive) { note.textContent = "This is a preview, so nothing was sent. On the live site this signs people up."; return; }
    try {
      const res = await fetch("/", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ "form-name": "newsletter", email, page: location.pathname }).toString() });
      if (!res.ok) throw new Error(res.status);
      f.innerHTML = `<p class="label">Thanks, you're on the list.</p>`;
    } catch (err) { note.textContent = "That didn't go through. Please try again, or follow us on Instagram."; }
  }));

  // on the live site each product has its own page (made by scripts/build-seo.js); in a preview use product.html
  const itemLink = (slug) => (onLive ? `/item/${slug}` : `product.html?item=${slug}#${slug}`);
  const card = (p) => `<a class="card" href="${itemLink(p.slug)}">
      <div class="img"><img src="${sized(img(p), 600)}" alt="${esc(p.title)}" loading="lazy" width="600" height="750">${p.sold ? '<span class="tag sold">Sold</span>' : ""}</div>
      <p class="label brand">${esc(p.brand)}</p><p class="name">${esc(p.title)}</p>
      <p class="price">${p.sold ? "Sold" : money(p.price)}${p.size ? `<span class="size">${esc(p.size)}</span>` : ""}</p></a>`;

  // home
  if (page === "home") {
    const hero = S.homeImage || (live[0] ? img(live[0]) : "");
    if (hero) bitmap($("#splash-bg"), hero);
    $("#splash-foot").textContent = S.address + " · " + S.hours;
    const nw = $("#splash-new");
    if (nw && live.length) nw.innerHTML = `<div>${live.slice(0, 4).map((p) => `<a href="${itemLink(p.slug)}" title="${esc(p.title)}"><img src="${sized(img(p), 200)}" alt="${esc(p.title)}" width="200" height="250"></a>`).join("")}</div>`;
  }


  // home background as a 1-bit dithered bitmap (Atkinson), redrawn to fit the screen
  function bitmap(el, src) {
    el.style.backgroundImage = `url("${src}")`; // plain photo until the bitmap is ready
    const pic = new Image();
    pic.onload = () => {
      const cv = document.createElement("canvas");
      el.appendChild(cv);
      const draw = () => {
        const px = innerWidth < 700 ? 2 : 3; // size of one bitmap pixel on screen
        const w = Math.ceil(innerWidth / px), h = Math.ceil(innerHeight / px);
        cv.width = w; cv.height = h;
        const c = cv.getContext("2d", { willReadFrequently: true });
        const s = Math.max(w / pic.width, h / pic.height); // cover crop
        const dw = pic.width * s, dh = pic.height * s;
        c.drawImage(pic, (w - dw) / 2, (h - dh) * 0.3, dw, dh);
        let d;
        try { d = c.getImageData(0, 0, w, h); } catch (e) { cv.remove(); return; }
        const g = new Float32Array(w * h), a = d.data;
        for (let i = 0; i < w * h; i++) {
          const v = 0.299 * a[i * 4] + 0.587 * a[i * 4 + 1] + 0.114 * a[i * 4 + 2];
          g[i] = Math.min(255, Math.max(0, (v - 128) * 1.15 + 128)); // a touch more contrast
        }
        const spread = [[1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2]];
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          const i = y * w + x, on = g[i] > 128 ? 255 : 0, err = (g[i] - on) / 8;
          g[i] = on;
          for (const [dx, dy] of spread) {
            const X = x + dx, Y = y + dy;
            if (X >= 0 && X < w && Y < h) g[Y * w + X] += err;
          }
        }
        for (let i = 0; i < w * h; i++) { // ink and paper rather than pure black and white
          const on = g[i] > 128;
          a[i * 4] = on ? 243 : 27; a[i * 4 + 1] = on ? 239 : 26; a[i * 4 + 2] = on ? 230 : 23; a[i * 4 + 3] = 255;
        }
        c.putImageData(d, 0, 0);
        el.style.backgroundImage = "none";
      };
      draw();
      let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(draw, 150); });
    };
    pic.src = src;
  }

  // shop
  if (page === "shop") {
    const q = new URLSearchParams(location.search);
    const fixedBrand = document.body.dataset.brand || ""; // set on the brand pages made by scripts/build-seo.js
    let view = wantSold ? "sold" : "available", brand = fixedBrand || q.get("brand") || "All", size = q.get("size") || "All", sort = q.get("sort") || "new";
    const pick = (id, label, value, opts) => `<label class="pick"><span class="label">${label}</span><select id="${id}">${opts.map(([v, t]) => `<option value="${esc(v)}"${v === value ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;
    const sortBy = { new: () => 0, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price };
    const draw = () => {
      const pool = P.filter((p) => (view === "sold" ? p.sold : !p.sold));
      const brands = [...new Set(pool.map((p) => p.brand))].sort((a, b) => a.localeCompare(b));
      if (brand !== "All" && !brands.includes(brand)) brands.unshift(brand);
      const inBrand = pool.filter((p) => brand === "All" || p.brand === brand);
      const sizes = [...new Set(inBrand.map((p) => p.size).filter(Boolean))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
      if (size !== "All" && !sizes.includes(size)) size = "All";
      if (!fixedBrand) $("#title").textContent = view === "sold" ? "Archive" : "Shop";
      $("#filters").innerHTML =
        `<div class="views">${["available", "sold"].map((v) => `<button data-v="${v}" class="${v === view ? "on" : ""}">${v === "sold" ? "Sold archive" : "Available"}</button>`).join("")}</div>` +
        `<div class="picks">${pick("brand", "Brand", brand, [["All", "All brands"], ...brands.map((b) => [b, b])])}` +
        pick("size", "Size", size, [["All", "All sizes"], ...sizes.map((s) => [s, s])]) +
        (view === "sold" ? "" : pick("sort", "Sort", sort, [["new", "Newest"], ["low", "Price, low to high"], ["high", "Price, high to low"]])) + `</div>`;
      const list = inBrand.filter((p) => size === "All" || p.size === size).slice().sort(sortBy[sort] || sortBy.new);
      $("#grid").innerHTML = list.length ? list.map(card).join("") : `<p>Nothing here right now. New pieces go up most weeks, follow along on <a href="${S.instagram}">Instagram</a> or ask us to source something.</p>`;
      $("#count").textContent = list.length + (list.length === 1 ? " piece" : " pieces");
      // keep the choices in the address so a filtered view can be shared or come back to
      if (!fixedBrand) {
        const u = new URLSearchParams();
        if (view === "sold") u.set("view", "sold");
        if (brand !== "All") u.set("brand", brand);
        if (size !== "All") u.set("size", size);
        if (sort !== "new" && view !== "sold") u.set("sort", sort);
        try { history.replaceState(null, "", location.pathname + (u.toString() ? "?" + u : "") + (view === "sold" ? "#sold" : "")); } catch (e) {}
      }
    };
    $("#filters").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b || !b.dataset.v) return;
      view = b.dataset.v; draw();
    });
    $("#filters").addEventListener("change", (e) => {
      if (e.target.id === "brand") {
        if (fixedBrand && e.target.value !== fixedBrand) { location.href = e.target.value === "All" ? "/shop.html" : brandLink(e.target.value); return; }
        brand = e.target.value;
      }
      if (e.target.id === "size") size = e.target.value;
      if (e.target.id === "sort") sort = e.target.value;
      draw();
    });
    draw();
  }

  // product
  if (page === "product") {
    const p = P.find((x) => x.slug === (document.body.dataset.slug || new URLSearchParams(location.search).get("item") || location.hash.slice(1)));
    if (!p) { $("#product").innerHTML = `<p>That piece can't be found. <a href="shop.html">Back to the shop</a>.</p>`; return; }
    document.title = p.title + " | Me to a Tee";
    const n = Array.isArray(p.images) ? p.images.length : p.images || 1; // images can be a number or a list of photos
    const meas = Object.entries(p.measurements || {}).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
    const subject = encodeURIComponent("Enquiry: " + p.title);
    const buyHref = p.stripeLink || `mailto:${S.email}?subject=${subject}`;
    const buy = p.sold
      ? `<a class="btn" aria-disabled="true">Sold</a>`
      : p.stripeLink && basketOn
        ? `<button class="btn" id="add">${basket.includes(p.slug) ? "In your basket · view" : `Add to basket · ${money(p.price)}`}</button> <a class="btn ghost" href="${p.stripeLink}">Buy now</a>`
        : p.stripeLink
        ? `<a class="btn" href="${p.stripeLink}">Buy now · ${money(p.price)}</a>`
        : `<a class="btn" href="${buyHref}">Enquire to buy</a>`;
    // more to look at: other pieces for sale from the same brand first, then the newest pieces
    const others = live.filter((x) => x.slug !== p.slug);
    const more = [...others.filter((x) => x.brand === p.brand), ...others.filter((x) => x.brand !== p.brand)].slice(0, 4);
    const sameBrand = others.some((x) => x.brand === p.brand);
    const shots = Array.from({ length: n }, (_, i) => img(p, i + 1));
    $("#product").innerHTML = `
      <div class="gallery"><div class="main" id="slides" tabindex="0" aria-label="Photos, swipe for more">${shots.map((s, i) => `<img src="${sized(s, 1100)}" alt="${esc(p.title)}${i ? `, photo ${i + 1}` : ""}"${i ? ' loading="lazy"' : ""} width="1100" height="1375">`).join("")}</div>
        ${n > 1 ? `<p class="count label" id="slide-count" aria-hidden="true">1 / ${n}</p><div class="thumbs">${shots.map((s, i) => `<button class="${i ? "" : "on"}" data-i="${i}" aria-label="Show photo ${i + 1}"><img src="${sized(s, 200)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}</div>
      <div class="info"><p class="label"><a href="${brandLink(p.brand)}">${esc(p.brand)}</a></p><h1>${esc(p.title)}</h1>
        <p class="price">${p.sold ? "Sold" : money(p.price)}${p.size ? `<span class="size">Size ${esc(p.size)}</span>` : ""}</p>
        ${p.sold ? `<p class="sold-note">This piece has sold. ${sameBrand ? `See what's in from <a href="${brandLink(p.brand)}">${esc(p.brand)}</a>, or` : "We"} can look out for something similar: <a href="${S.instagram}">DM us</a> or <a href="mailto:${S.email}?subject=${encodeURIComponent("Looking for: " + p.title)}">email</a>.</p>` : ""}
        <div class="buy" id="buy">${buy} <a class="btn ghost" href="${S.instagram}">DM us</a>${navigator.share ? ` <button class="btn ghost" id="share" type="button">Share</button>` : ""}</div>
        ${p.sold ? "" : `<ul class="trust">
          <li>Checked by hand for authenticity</li>
          <li>${esc(S.shipping)}</li>
          <li>14-day returns on online orders</li>
          <li>Secure checkout with Stripe</li></ul>`}
        <p class="desc">${esc(p.description)}</p>
        <dl class="spec"><div><dt>Size</dt><dd>${esc(p.size)}</dd></div>${meas}</dl>
        ${meas ? `<p class="note">Measurements are approximate, taken by hand with the garment laid flat, so allow for a little variation.</p>` : ""}
        <p class="cond">${esc(p.condition)}</p>
        <p class="small">Questions about fit or condition? <a href="${S.instagram}">DM us</a> or <a href="mailto:${S.email}?subject=${subject}">email</a>. See <a href="policies.html">delivery &amp; returns</a>.</p></div>
      ${more.length ? `<section class="more"><div class="section-head"><h2>${p.sold ? "Still available" : sameBrand ? `More from ${esc(p.brand)}` : "New in"}</h2><a class="label" href="${sameBrand ? brandLink(p.brand) : "shop.html"}">See all →</a></div>
        <div class="grid">${more.map(card).join("")}</div></section>` : ""}
      ${p.sold ? "" : `<div class="buybar" id="buybar" aria-hidden="true"><div><p class="label">${esc(p.brand)} · ${esc(p.size)}</p><p class="price">${money(p.price)}</p></div><a class="btn" href="${buyHref}" tabindex="-1">${p.stripeLink ? "Buy now" : "Enquire"}</a></div>`}`;
    // photo slider: swipe on a phone, or use the small photos underneath
    const slides = $("#slides"), thumbs = document.querySelectorAll(".thumbs button");
    const show = (i) => { thumbs.forEach((x, j) => x.classList.toggle("on", j === i)); const c = $("#slide-count"); if (c) c.textContent = `${i + 1} / ${n}`; };
    slides.addEventListener("scroll", () => show(Math.round(slides.scrollLeft / slides.clientWidth)), { passive: true });
    // the buy bar slides up on a phone once the main buy button has scrolled out of sight
    const bar = $("#buybar");
    if (bar) {
      const buyBox = $("#buy");
      const check = () => bar.classList.toggle("show", buyBox.getBoundingClientRect().bottom < 0);
      addEventListener("scroll", check, { passive: true }); check();
    }
    $("#product").addEventListener("click", (e) => {
      if (e.target.closest("#add")) {
        if (!basket.includes(p.slug)) { basket.push(p.slug); saveBasket(); e.target.closest("#add").textContent = "In your basket · view"; }
        else location.href = "/basket.html";
        return;
      }
      if (e.target.closest("#share")) { navigator.share({ title: p.title, text: `${p.title}, ${money(p.price)} at ${S.name}`, url: onLive ? `https://m2at.co.uk/item/${p.slug}` : location.href }).catch(() => {}); return; }
      const b = e.target.closest(".thumbs button"); if (!b) return;
      slides.scrollTo({ left: slides.clientWidth * +b.dataset.i, behavior: "smooth" });
      show(+b.dataset.i);
    });
  }

  // basket page
  if (page === "basket") {
    const draw = (msg = "") => {
      const items = basket.map((s) => P.find((p) => p.slug === s)).filter(Boolean);
      const sub = items.reduce((n, p) => n + p.price, 0);
      $("#basket").innerHTML = !basketOn ? `<p>Online basket coming soon. For now, use <b>Buy now</b> on each piece. <a href="shop.html">Back to the shop</a>.</p>`
        : !items.length ? `<p>Your basket is empty. <a href="shop.html">Have a look in the shop</a>.</p>${msg ? `<p class="form-note">${esc(msg)}</p>` : ""}`
        : `<ul class="basket-list">${items.map((p) => `<li><a href="${itemLink(p.slug)}"><img src="${sized(img(p), 200)}" alt=""></a>
            <div><p class="label">${esc(p.brand)}</p><a class="name" href="${itemLink(p.slug)}">${esc(p.title)}</a><p class="small">Size ${esc(p.size)}</p></div>
            <div class="end"><p class="price">${money(p.price)}</p><button class="link" data-rm="${p.slug}">Remove</button></div></li>`).join("")}</ul>
          <div class="basket-total"><div><span>Subtotal</span><span>${money(sub)}</span></div>
            <div><span>Delivery</span><span>£5 UK tracked, or free collection in store. Chosen at checkout.</span></div></div>
          ${msg ? `<p class="form-note">${esc(msg)}</p>` : ""}
          <button class="btn" id="checkout">Checkout · ${money(sub)} + delivery</button>
          <p class="small">One-off pieces aren't reserved until you've paid. See <a href="policies.html">delivery &amp; returns</a>.</p>`;
    };
    $("#basket").addEventListener("click", async (e) => {
      const rm = e.target.closest("[data-rm]");
      if (rm) { basket = basket.filter((s) => s !== rm.dataset.rm); saveBasket(); draw(); return; }
      const go = e.target.closest("#checkout"); if (!go) return;
      go.disabled = true; go.textContent = "Opening secure checkout…";
      try {
        const res = await fetch("/api/checkout", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ items: basket }) });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.url) { location.href = data.url; return; }
        if (data.gone) { basket = basket.filter((s) => !data.gone.includes(s)); saveBasket(); }
        draw((data.error || "Checkout isn't working right now.") + (data.gone ? " We've taken them out of your basket." : ""));
      } catch (err) { draw("Couldn't reach checkout. Check your connection and try again."); }
    });
    draw();
  }

  // links to Instagram written into pages
  document.querySelectorAll(".ig-link").forEach((a) => (a.href = S.instagram));

  // blog list
  const POSTS = window.POSTS || [];
  const date = (d) => new Date(d + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  if (page === "blog") {
    $("#posts").innerHTML = POSTS.length ? POSTS.map((b) => `<a class="post-card" href="${onLive ? `/post/${b.slug}` : `post.html?post=${b.slug}#${b.slug}`}">
      <div class="img"><img src="${sized(b.image, 700)}" alt="" loading="lazy"></div>
      <div><p class="label">${date(b.date)}</p><h3>${esc(b.title)}</h3><p>${esc(b.excerpt)}</p></div></a>`).join("") : "<p>No posts yet.</p>";
  }

  // single post
  if (page === "post") {
    const b = POSTS.find((x) => x.slug === (document.body.dataset.post || new URLSearchParams(location.search).get("post") || location.hash.slice(1)));
    if (!b) { $("#post").innerHTML = `<p>That post can't be found. <a href="blog.html">Back to the blog</a>.</p>`; }
    else {
      document.title = b.title + " | Me to a Tee";
      $("#post").innerHTML = `<p class="label">${date(b.date)}</p><h1>${esc(b.title)}</h1>
        <img class="post-img" src="${sized(b.image, 1200)}" alt="">
        ${b.body.map((t) => t.startsWith("## ") ? `<h2>${esc(t.slice(3))}</h2>` : `<p>${esc(t)}</p>`).join("")}
        ${b.link ? `<a class="btn" href="${b.link.href}">${esc(b.link.text)}</a>` : ""}
        <p class="small"><a href="blog.html">← All posts</a></p>`;
    }
  }

  // forms are handled by Netlify on the live site. Anywhere else (a preview), show a note instead of sending
  // Netlify turns away anything over about 8 MB in one go, and a few phone photos are more than that,
  // so photos are shrunk in the browser first (to 1600px, roughly 300 KB each) and sent in the background.
  const MAX_BYTES = 7.5 * 1024 * 1024, MAX_PHOTOS = 8;
  const shrink = (file) => new Promise((done) => {
    if (!/^image\//.test(file.type) || file.type === "image/gif") return done(file);
    const url = URL.createObjectURL(file), pic = new Image();
    pic.onload = () => {
      const s = Math.min(1, 1600 / Math.max(pic.naturalWidth, pic.naturalHeight));
      const cv = document.createElement("canvas");
      cv.width = Math.round(pic.naturalWidth * s); cv.height = Math.round(pic.naturalHeight * s);
      cv.getContext("2d").drawImage(pic, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(url);
      cv.toBlob((b) => done(b && b.size < file.size ? new File([b], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }) : file), "image/jpeg", 0.8);
    };
    pic.onerror = () => { URL.revokeObjectURL(url); done(file); }; // a format this browser can't read: send it as it is
    pic.src = url;
  });
  document.querySelectorAll("form.form").forEach((f) => f.addEventListener("submit", async (e) => {
    e.preventDefault();
    const note = f.querySelector(".form-note"), btn = f.querySelector('button[type="submit"]');
    if (!onLive) { note.textContent = "This is a preview, so nothing was sent. On the live site this form sends straight to you."; return; }
    const data = new FormData(f), input = f.querySelector('input[type="file"]');
    const label = btn ? btn.textContent : "";
    if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }
    note.textContent = "";
    try {
      if (input && input.files.length) {
        data.delete(input.name);
        const files = [...input.files].slice(0, MAX_PHOTOS);
        if (input.files.length > MAX_PHOTOS) note.textContent = `Only the first ${MAX_PHOTOS} photos will be sent.`;
        if (btn) btn.textContent = "Preparing photos…";
        let total = 0;
        for (const file of files) {
          const small = await shrink(file);
          if (total + small.size > MAX_BYTES) { note.textContent = "Some photos were too large to send, so we've sent the rest. You can send more on Instagram."; continue; }
          total += small.size; data.append(input.name, small, small.name);
        }
        if (btn) btn.textContent = "Sending…";
      }
      const res = await fetch("/", { method: "POST", body: data });
      if (!res.ok) throw new Error(res.status);
      location.href = f.getAttribute("action") || "thanks.html";
    } catch (err) {
      note.textContent = `That didn't send. Please try again with fewer photos, or send them to us on Instagram or by email (${S.email}).`;
      if (btn) { btn.disabled = false; btn.textContent = label; }
    }
  }));
})();
