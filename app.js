(function () {
  const S = window.SITE, P = window.PRODUCTS || [];
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const money = (n) => "£" + Number(n).toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 2 : 0 });
  const img = (p, i = 1) => `images/products/${p.slug}/${i}.jpg`;

  // announcement strip across the top of every page (set in products.js)
  if (S.banner && (!S.bannerUntil || new Date() <= new Date(S.bannerUntil + "T23:59:59"))) {
    const b = document.createElement("div");
    b.className = "announce";
    b.textContent = S.banner;
    document.body.prepend(b);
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
  if ($("#foot")) $("#foot").innerHTML = `<div class="wrap"><div><a href="${S.instagram}">Instagram</a><a href="mailto:${S.email}">Email</a><a href="shop.html?view=sold#sold">Archive</a><a href="policies.html">Delivery &amp; returns</a></div>
    <p class="label">${esc(S.address)} · ${esc(S.hours)}</p></div>`;

  // on the live site each product has its own page (made by scripts/build-seo.js); in a preview use product.html
  const onLive = /(^|\.)m2at\.co\.uk$|\.netlify\.app$/.test(location.hostname);
  const itemLink = (slug) => (onLive ? `/item/${slug}` : `product.html?item=${slug}#${slug}`);
  const card = (p) => `<a class="card" href="${itemLink(p.slug)}">
      <div class="img"><img src="${img(p)}" alt="${esc(p.title)}" loading="lazy">${p.sold ? '<span class="tag sold">Sold</span>' : ""}</div>
      <p class="label brand">${esc(p.brand)}</p><p class="name">${esc(p.title.split(",")[0])}</p>
      <p class="price">${p.sold ? "Sold" : money(p.price)}</p></a>`;

  // home
  if (page === "home") {
    const live = P.filter((p) => !p.sold);
    const hero = S.homeImage || (live[0] ? img(live[0]) : "");
    if (hero) bitmap($("#splash-bg"), hero);
    $("#splash-foot").textContent = S.address + " · " + S.hours;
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
    let view = wantSold ? "sold" : "available", brand = "All";
    const brands = ["All", ...new Set(P.map((p) => p.brand))];
    const draw = () => {
      $("#title").textContent = view === "sold" ? "Archive" : "Shop";
      $("#filters").innerHTML =
        ["available", "sold"].map((v) => `<button data-v="${v}" class="${v === view ? "on" : ""}">${v === "sold" ? "Sold archive" : "Available"}</button>`).join("") +
        `<label class="brand-pick"><span class="label">Brand</span><select id="brand">${brands.map((b) => `<option${b === brand ? " selected" : ""}>${esc(b)}</option>`).join("")}</select></label>`;
      const list = P.filter((p) => (view === "sold" ? p.sold : !p.sold) && (brand === "All" || p.brand === brand));
      $("#grid").innerHTML = list.length ? list.map(card).join("") : `<p>Nothing here right now. New pieces go up most weeks, follow along on <a href="${S.instagram}">Instagram</a>.</p>`;
      $("#count").textContent = list.length + (list.length === 1 ? " piece" : " pieces");
    };
    $("#filters").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.v) view = b.dataset.v; draw();
    });
    $("#filters").addEventListener("change", (e) => { if (e.target.id === "brand") { brand = e.target.value; draw(); } });
    draw();
  }

  // product
  if (page === "product") {
    const p = P.find((x) => x.slug === (document.body.dataset.slug || new URLSearchParams(location.search).get("item") || location.hash.slice(1)));
    if (!p) { $("#product").innerHTML = `<p>That piece can't be found. <a href="shop.html">Back to the shop</a>.</p>`; return; }
    document.title = p.title.split(",")[0] + " | Me to a Tee";
    const n = Array.isArray(p.images) ? p.images.length : p.images || 1; // images can be a number or a list of photos
    const meas = Object.entries(p.measurements || {}).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
    const subject = encodeURIComponent("Enquiry: " + p.title.split(",")[0]);
    const buy = p.sold
      ? `<a class="btn" aria-disabled="true">Sold</a>`
      : p.stripeLink && basketOn
        ? `<button class="btn" id="add">${basket.includes(p.slug) ? "In your basket · view" : `Add to basket · ${money(p.price)}`}</button> <a class="btn ghost" href="${p.stripeLink}">Buy now</a>`
        : p.stripeLink
        ? `<a class="btn" href="${p.stripeLink}">Buy now · ${money(p.price)}</a>`
        : `<a class="btn" href="mailto:${S.email}?subject=${subject}">Enquire to buy</a>`;
    $("#product").innerHTML = `
      <div class="gallery"><div class="main"><img id="main" src="${img(p)}" alt="${esc(p.title)}"></div>
        ${n > 1 ? `<div class="thumbs">${Array.from({ length: n }, (_, i) => `<button class="${i ? "" : "on"}" data-i="${i + 1}"><img src="${img(p, i + 1)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}</div>
      <div class="info"><p class="label">${esc(p.brand)}</p><h1>${esc(p.title)}</h1>
        <p class="price">${p.sold ? "Sold" : money(p.price)}</p>
        ${buy} <a class="btn ghost" href="${S.instagram}">DM us</a>
        <p class="desc">${esc(p.description)}</p>
        <dl class="spec"><div><dt>Size</dt><dd>${esc(p.size)}</dd></div>${meas}</dl>
        ${meas ? `<p class="note">Measurements are approximate, taken by hand with the garment laid flat, so allow for a little variation.</p>` : ""}
        <p class="cond">${esc(p.condition)}</p>
        <p class="small">${esc(S.shipping)} See <a href="policies.html">delivery &amp; returns</a>.</p></div>`;
    $("#product").addEventListener("click", (e) => {
      if (e.target.closest("#add")) {
        if (!basket.includes(p.slug)) { basket.push(p.slug); saveBasket(); e.target.closest("#add").textContent = "In your basket · view"; }
        else location.href = "/basket.html";
        return;
      }
      const b = e.target.closest(".thumbs button"); if (!b) return;
      $("#main").src = img(p, b.dataset.i);
      document.querySelectorAll(".thumbs button").forEach((x) => x.classList.toggle("on", x === b));
    });
  }

  // basket page
  if (page === "basket") {
    const draw = (msg = "") => {
      const items = basket.map((s) => P.find((p) => p.slug === s)).filter(Boolean);
      const sub = items.reduce((n, p) => n + p.price, 0);
      $("#basket").innerHTML = !basketOn ? `<p>Online basket coming soon. For now, use <b>Buy now</b> on each piece. <a href="shop.html">Back to the shop</a>.</p>`
        : !items.length ? `<p>Your basket is empty. <a href="shop.html">Have a look in the shop</a>.</p>${msg ? `<p class="form-note">${esc(msg)}</p>` : ""}`
        : `<ul class="basket-list">${items.map((p) => `<li><a href="${itemLink(p.slug)}"><img src="${img(p)}" alt=""></a>
            <div><p class="label">${esc(p.brand)}</p><a class="name" href="${itemLink(p.slug)}">${esc(p.title.split(",")[0])}</a><p class="small">Size ${esc(p.size)}</p></div>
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
    $("#posts").innerHTML = POSTS.length ? POSTS.map((b) => `<a class="post-card" href="post.html?post=${b.slug}#${b.slug}">
      <div class="img"><img src="${b.image}" alt="" loading="lazy"></div>
      <div><p class="label">${date(b.date)}</p><h3>${esc(b.title)}</h3><p>${esc(b.excerpt)}</p></div></a>`).join("") : "<p>No posts yet.</p>";
  }

  // single post
  if (page === "post") {
    const b = POSTS.find((x) => x.slug === (new URLSearchParams(location.search).get("post") || location.hash.slice(1)));
    if (!b) { $("#post").innerHTML = `<p>That post can't be found. <a href="blog.html">Back to the blog</a>.</p>`; }
    else {
      document.title = b.title + " | Me to a Tee";
      $("#post").innerHTML = `<p class="label">${date(b.date)}</p><h1>${esc(b.title)}</h1>
        <img class="post-img" src="${b.image}" alt="">
        ${b.body.map((t) => t.startsWith("## ") ? `<h2>${esc(t.slice(3))}</h2>` : `<p>${esc(t)}</p>`).join("")}
        ${b.link ? `<a class="btn" href="${b.link.href}">${esc(b.link.text)}</a>` : ""}
        <p class="small"><a href="blog.html">← All posts</a></p>`;
    }
  }

  // forms are handled by Netlify on the live site. Anywhere else (a preview), show a note instead of sending
  const live = /(^|\.)m2at\.co\.uk$|\.netlify\.app$/.test(location.hostname);
  document.querySelectorAll("form.form").forEach((f) => f.addEventListener("submit", (e) => {
    if (live) return;
    e.preventDefault();
    f.querySelector(".form-note").textContent = "This is a preview, so nothing was sent. On the live site this form sends straight to you.";
  }));
})();
