# m2at.co.uk: how to run your site

Your shop is a simple website: no monthly platform fee, Stripe takes payments, Netlify hosts it.
Day to day you only touch two things: **products.js** and the **images** folder.

## 1. Add a new item
1. Make a folder in `images/products/` with a short name, e.g. `stone-island-overshirt-navy`.
2. Put the photos in it named `1.jpg`, `2.jpg`, `3.jpg`… (1 is the main photo; under 1500px wide keeps the site fast).
3. Open `products.js`, copy one product block, paste it at the **top** of the list and change:
   `slug` (same as the folder name), `brand`, `title`, `price`, `size`, `measurements`, `condition`, `description`, `images` (how many photos).
4. Paste in the Stripe link (step 2). Leave `stripeLink: ""` and the page shows "Enquire to buy" instead.
5. Redeploy (step 4).

Tip: send Claude the photos as usual and ask for the listing "as a products.js block" too.

## 2. Make a Stripe payment link (one per item)
1. Create a free account at stripe.com and connect your bank.
2. Dashboard → **Payment Links** → **New**. Add the product (name, price, one photo).
3. In the options: turn on **collect customers' addresses** (for postage), add your **shipping rate**, and if offered, **limit the number of payments to 1** so a one-off piece can't sell twice.
4. Under "After payment", redirect to `https://m2at.co.uk/shop.html`.
5. Copy the link (starts `https://buy.stripe.com/...`) into that product's `stripeLink`.

Stripe emails you on every sale. Fees are roughly 1.5% + 20p for UK cards (check stripe.com/gb/pricing).

## 3. When something sells
Change `sold: false` to `sold: true` and redeploy. It moves to the **Archive** page, so the site doubles as your back catalogue.
Also deactivate the payment link in Stripe if you didn't set the 1-payment limit. If it sold in store or on Vinted, do the same.

## 4. Put it online (Netlify)
First time:
1. Log in at app.netlify.com → **Add new site → Deploy manually**.
2. Drag this whole folder onto the page. You get a test address like `something.netlify.app` — check it.

To update later: open the site in Netlify → **Deploys** → drag the folder on again.

## 5. Move m2at.co.uk across from Shopify
Do this last, once the Netlify version looks right.
1. Netlify → your site → **Domain management → Add a domain** → `m2at.co.uk`.
2. Where your domain's DNS lives (if you bought it through Shopify: Shopify admin → Settings → Domains → your domain → Domain settings → Edit DNS):
   - change the **A record** for `@` to `75.2.60.5`
   - change the **CNAME** for `www` to your `something.netlify.app` address
   Netlify shows the exact values to use on the domain screen — go with those if they differ.
3. Wait up to 24 hours, then turn on **HTTPS** in Netlify (usually automatic).
4. Only cancel the Shopify plan once the new site is live and working. If the domain was bought through Shopify, keep it registered there or transfer it out first.

## 6. Sell form (Netlify Forms)
Both forms send to Netlify, with no extra service needed.
1. After your first deploy: Netlify → your site → **Forms** → **Enable form detection**, then deploy again.
2. Submissions appear under **Forms** as `sell`. Add an email notification there so each one lands in your inbox.
3. The free plan covers a modest number of submissions a month, which is plenty for sell offers.
In the Claude preview the forms only show a note; they work once the site is on Netlify.

## 7. Write a blog post
Open `posts.js`, copy a post block to the top, and change the title, date, photo, excerpt and paragraphs. Start a paragraph with `## ` to make it a subheading. Send Claude the idea and photos and ask for "a posts.js block" if you'd rather.

## Files
- `index.html` home · `shop.html` shop + archive · `product.html` every product page · `sell.html` · `about.html` · `blog.html` + `post.html` · `thanks.html` (after a form is sent) · `policies.html` delivery & returns
- `posts.js` your blog posts
- `products.js` your stock and shop settings (email, Instagram, postage) — **change the placeholders at the top**
- `styles.css` look and feel · `app.js` makes it work (no need to edit)

Preview on your Mac: in Terminal, `cd` into this folder and run `python3 -m http.server`, then open http://localhost:8000

## 8. Google and link previews (automatic)
Each time the site publishes, Netlify runs `scripts/build-seo.js`. It reads products.js and makes a page for every product (`m2at.co.uk/item/<slug>`), a `sitemap.xml` for Google, link previews with the item photo for when links are shared, and your shop's address and hours for Google. You don't need to do anything. Just keep products.js up to date.
- If your opening hours change, update both `hours` and `openingHours` in products.js.
- Paste your Google Maps / business profile link into `googleProfile` in products.js.
It also makes a page for every brand with two or more pieces for sale (`m2at.co.uk/brand/stone-island`, `/brand/c-p-company`…) and a page for every blog post (`m2at.co.uk/post/<slug>`). These are the pages people find when they search "vintage Stone Island" and similar. The short introduction on each brand page is in `scripts/build-seo.js` under `BRAND_INTROS`.
- Don't run the script yourself or commit the `item/`, `brand/` or `post/` folders or `sitemap.xml`. Netlify makes them fresh every time.

## 9. Basket (buy several pieces in one checkout)
Shoppers can add pieces to a basket and pay for them together in one Stripe checkout, with one delivery charge (£5 tracked) or free collection in store. Each piece's own **Buy now** link still works as before.
- It's switched off for everyone until `basket: true` in products.js. To try it in just your own browser first, open `m2at.co.uk/shop.html?basket=on` (and `?basket=off` to hide it again).
- Prices come from products.js on the live site, so keep a piece's price there and on its Stripe link the same.
- A piece is only for sale in the basket while its own Stripe payment link is **active**. When a basket order is paid, the site switches those pieces' links off automatically, so they can't sell twice. Still set `sold: true` as usual so they move to the Archive.
- Basket orders appear in Stripe under **Payments** like any other sale, with the pieces listed and the delivery choice.
- It needs two settings in Netlify (Project configuration → Environment variables): `STRIPE_SECRET_KEY` (a Stripe restricted key with **Write** access to Checkout Sessions, Payment Links, Products and Prices) and `STRIPE_WEBHOOK_SECRET`. New settings only take effect after the next publish.
- The code is in `netlify/functions/` (checkout.mjs and stripe-webhook.mjs). No need to edit it.

## 10. Email sign-up
Every page has a sign-up box in the footer ("Get an email when new pieces go up"). Sign-ups land in Netlify under **Forms** as `newsletter`. You can download them as a spreadsheet there, and add an email notification so you see each one. Form submissions don't use Netlify credits. When you want to email the list, paste the addresses into Gmail as BCC, or import them into a free mailing tool such as Mailchimp or Kit.

## 11. Photos load faster on the live site
On m2at.co.uk the shop and product pages ask Netlify for smaller copies of your photos (Netlify's image CDN), so phones don't download full-size originals. You don't need to do anything: keep adding photos as `1.jpg`, `2.jpg`… under 1500px wide as before.
