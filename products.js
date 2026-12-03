/* =========================================================
   ME TO A TEE — SHOP SETTINGS AND STOCK
   This is the only file you need to edit day to day.
   ========================================================= */

window.SITE = {
  name: "Me to a Tee",
  email: "hello@m2at.co.uk",                         // CHANGE to your real email
  instagram: "https://www.instagram.com/metoatee/",  // CHANGE to your real Instagram link
  address: "50 Market Street, Darwen, BB3 1PS",
  hours: "Wednesday to Saturday, 11am to 5pm",
  shipping: "UK tracked delivery, £5. Free collection in store.", // CHANGE to your real postage
  homeImage: "images/products/cp-goggle-jacket-1992/1.jpg"  // the big home page photo. Swap for a lifestyle or shop photo, e.g. "images/home.jpg"
};

/* ---------------------------------------------------------
   PRODUCTS
   Newest at the top. To add an item, copy one block,
   paste it at the top and change the details.

   slug        short unique name, used in the web address
   stripeLink  your Stripe Payment Link. Leave "" to show an
               "Enquire" button instead of "Buy now"
   sold        true once it's sold. It stays on the site in
               the Sold archive
   images      photos in images/products/<slug>/, first is main
   --------------------------------------------------------- */

window.PRODUCTS = [
  {
    slug: "cp-goggle-jacket-1992",
    brand: "C.P. Company",
    title: "C.P. Company goggle jacket, AW1992 deadstock",
    price: 995,
    size: "IT 46 (fits like a UK S)",
    measurements: { "Pit to pit": "21\"", "Length": "28.5\"" },
    condition: "Deadstock with tags. Sun faded to a purple patina on the shoulders and hood. Lenses intact.",
    description: "Never-worn Osti-era goggle jacket from Autumn/Winter 1992, with the original \"Ideas from Massimo Osti\" swing tags. Goggle hood, arm lens, bellows pockets with stamped brass snaps, and a green mesh lining.",
    stripeLink: "",
    sold: false,
    images: 7
  },
  {
    slug: "cp-goggle-hoodie-navy",
    brand: "C.P. Company",
    title: "C.P. Company goggle hoodie, navy",
    price: 95,
    size: "L",
    measurements: { "Pit to pit": "23\"", "Length": "24\"" },
    condition: "Good used condition. Light marks on the lenses, slight fading, and a small mark on the front.",
    description: "Full-zip navy fleece goggle hoodie with the built-in lenses, zipped pockets and thumbhole cuffs. Certilogo tagged.",
    stripeLink: "",
    sold: false,
    images: 5
  },
  {
    slug: "stone-island-crew-royal-blue",
    brand: "Stone Island",
    title: "Stone Island crew neck sweatshirt, royal blue",
    price: 75,
    size: "L",
    measurements: { "Pit to pit": "22\"", "Length": "26\"" },
    condition: "Good used condition. Soft washed-in colour, with light fuzzing on the badge edges.",
    description: "Garment-dyed cotton crew in bright royal blue, with the compass badge on its original buttons. Certilogo tagged.",
    stripeLink: "",
    sold: false,
    images: 5
  },
  {
    slug: "mastrum-embossed-sweatshirt-grey",
    brand: "Ma.Strum",
    title: "Ma.Strum embossed logo sweatshirt, grey",
    price: 35,
    size: "S",
    measurements: { "Pit to pit": "21\"", "Length": "24\"" },
    condition: "Good used condition. Soft faded grey, with the embossing still crisp.",
    description: "Washed slate grey crew neck with a tonal embossed Ma.Strum wordmark across the chest. Subtle and easy to wear.",
    stripeLink: "",
    sold: false,
    images: 4
  }
];
