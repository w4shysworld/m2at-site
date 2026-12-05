/* =========================================================
   ME TO A TEE — SHOP SETTINGS AND STOCK
   This is the only file you need to edit day to day.
   ========================================================= */

window.SITE = {
  name: "Me to a Tee",
  email: "metoateeuk@gmail.com",
  instagram: "https://www.instagram.com/metoatee_bwd/",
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
  {"slug": "stone-island-crewneck-sweatshirt-pale-grey", "brand": "Stone Island", "title": "Stone Island crewneck sweatshirt in pale grey", "price": 120, "size": "L", "measurements": {"Pit to pit": "22\"", "Length": "29\""}, "condition": "Used, good condition. Light wear to the badge edges.", "description": "Garment-dyed cotton fleece sweatshirt in a soft pale grey, with the compass badge on its buttons on the left arm. It has ribbed cuffs, collar and hem, and a regular fit. Authenticity is confirmed by the Certilogo tag.", "stripeLink": "https://buy.stripe.com/7sY28qbFSf5Rejzd1x8ww0J", "sold": false, "images": ["images/products/stone-island-crewneck-sweatshirt-pale-grey/1.jpg", "images/products/stone-island-crewneck-sweatshirt-pale-grey/2.jpg", "images/products/stone-island-crewneck-sweatshirt-pale-grey/3.jpg", "images/products/stone-island-crewneck-sweatshirt-pale-grey/4.jpg", "images/products/stone-island-crewneck-sweatshirt-pale-grey/5.jpg"]},
  {"slug": "reese-cooper-pyrophyte-hooded-jacket-beige-aw21", "brand": "Reese Cooper", "title": "Reese Cooper AW21 'Pyrophyte' hooded jacket in beige", "price": 250, "size": "L", "measurements": {"Pit to pit": "26\"", "Length": "24\""}, "condition": "Used, good condition. Light marks on the pale twill, nothing major.", "description": "From Reese Cooper's AW21 'Pyrophyte' collection. Heavy cotton twill in beige, covered in a black brushstroke and RCI graphic print. It has a high funnel neck with branded snaps, a hood, raglan sleeves, a key clip at the chest, big flap pockets and a drawcord hem. The story label is on the sleeve. Made in the USA.", "stripeLink": "https://buy.stripe.com/7sYcN4cJW2j5grH8Lh8ww0I", "sold": false, "images": ["images/products/reese-cooper-pyrophyte-hooded-jacket-beige-aw21/1.jpg", "images/products/reese-cooper-pyrophyte-hooded-jacket-beige-aw21/2.jpg", "images/products/reese-cooper-pyrophyte-hooded-jacket-beige-aw21/3.jpg", "images/products/reese-cooper-pyrophyte-hooded-jacket-beige-aw21/4.jpg", "images/products/reese-cooper-pyrophyte-hooded-jacket-beige-aw21/5.jpg", "images/products/reese-cooper-pyrophyte-hooded-jacket-beige-aw21/6.jpg", "images/products/reese-cooper-pyrophyte-hooded-jacket-beige-aw21/7.jpg"]},
  {"slug": "stone-island-cotton-knit-cream-ss1998", "brand": "Stone Island", "title": "Vintage Stone Island chunky cotton knit, cream, SS1998", "price": 160, "size": "L", "measurements": {"Pit to pit": "23\"", "Length": "29.5\""}, "condition": "Good used condition. Light wear on the badge edges and a loose thread at the rolled hem.", "description": "Spring/Summer 1998 heavy cotton knit with a rolled neck, cuffs and hem, and the compass badge on its original buttons. SPW era, made in Italy.", "stripeLink": "https://buy.stripe.com/7sY28q11ecXJejz8Lh8ww0H", "sold": false, "images": 5},
  {"slug": "belstaff-rift-overshirt-lilac", "brand": "Belstaff", "title": "Belstaff Rift overshirt, lilac", "price": 85, "size": "M", "measurements": {"Pit to pit": "22\""}, "condition": "Good used condition. Crinkled finish is part of the fabric.", "description": "Crinkled shimmer-shell nylon overshirt with a two-way zip, bellows chest pockets with a hidden zip pocket, and the phoenix patch on the sleeve. Water repellent.", "stripeLink": "https://buy.stripe.com/00wcN411eaPB7Vb4v18ww0F", "sold": false, "images": 4},
  {"slug": "adidas-freizeit-towelling-track-top", "brand": "Adidas", "title": "Adidas Originals Freizeit towelling track top, yellow and mint", "price": 70, "size": "L", "measurements": {"Pit to pit": "23.5\"", "Length": "27\""}, "condition": "Good used condition. Soft towelling with light wear.", "description": "Terry towelling track top from the Freizeit line, striped in lemon, orange, mint and green, with an embroidered trefoil, zip pockets and a tall rib collar.", "stripeLink": "https://buy.stripe.com/6oU5kCbFSg9Va3j8Lh8ww0E", "sold": false, "images": 4},
  {"slug": "barbour-engineered-garments-upland-wax-jacket-olive", "brand": "Barbour x Engineered Garments", "title": "Barbour x Engineered Garments Upland wax jacket, olive", "price": 250, "size": "M", "measurements": {"Pit to pit": "23\"", "Length": "31\""}, "condition": "Good used condition. Light wear to the wax and a few loose threads at the buttons.", "description": "Daiki Suzuki's take on a waxed hunting jacket: a blazer-style button front with rounded hem, stacked bellows pockets, a detachable cord-trimmed hood and olive cotton cuffs.", "stripeLink": "https://buy.stripe.com/fZucN4fW89Lx0sJf9F8ww0C", "sold": false, "images": 3},
  {"slug": "cp-company-hooded-field-jacket-black-aw1999", "brand": "C.P. Company", "title": "Vintage C.P. Company Urban Protection hooded field jacket, black, AW1999", "price": 500, "size": "IT 46 (roomy)", "measurements": {"Pit to pit": "24\"", "Length": "31\""}, "condition": "Good used condition. Light wear on the edges of the rubber chest patch.", "description": "From Moreno Ferrari's original Urban Protection range, Autumn/Winter 1999. Fleece-lined nylon field jacket with a drawcord hood, rubber C.P. patch and bellows pockets. Made in Italy.", "stripeLink": "https://buy.stripe.com/bJeeVc9xK3n93EV5z58ww0A", "sold": false, "images": 7},
  {
    slug: "cp-goggle-jacket-1992",
    brand: "C.P. Company",
    title: "C.P. Company goggle jacket, AW1992 deadstock",
    price: 995,
    size: "IT 46 (fits like a UK S)",
    measurements: { "Pit to pit": "21\"", "Length": "28.5\"" },
    condition: "Deadstock with tags. Sun faded to a purple patina on the shoulders and hood. Lenses intact.",
    description: "Never-worn Osti-era goggle jacket from Autumn/Winter 1992, with the original \"Ideas from Massimo Osti\" swing tags. Goggle hood, arm lens, bellows pockets with stamped brass snaps, and a green mesh lining.",
    stripeLink: "https://buy.stripe.com/3cI8wO6lye1N2AR5z58ww01",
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
    stripeLink: "https://buy.stripe.com/9B69AS9xKcXJdfvgdJ8ww02",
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
    stripeLink: "https://buy.stripe.com/7sYeVc8tGaPBcbr1iP8ww03",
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
    stripeLink: "https://buy.stripe.com/fZubJ09xKbTF7Vb6D98ww04",
    sold: false,
    images: 4
  },
  {"slug": "stone-island-nylon-metal-smock", "brand": "Stone Island", "title": "Stone Island Nylon Metal hooded smock, petrol blue", "price": 240, "size": "L (roomy cut)", "measurements": {"Pit to pit": "25\"", "Length": "30\""}, "condition": "Good used condition.", "description": "Crinkled iridescent Nylon Metal that shifts from petrol blue to slate. Diagonal neck zip, chest pouch, bellows cargo pockets and the detachable badge. Certilogo tagged.", "stripeLink": "", "sold": true, "images": 6},
  {"slug": "boneville-navy-arctic-field-jacket", "brand": "Boneville", "title": "Boneville Navy Arctic hooded field jacket, green", "price": 345, "size": "IT 50 (roomy)", "measurements": {"Pit to pit": "26\"", "Length": "29\""}, "condition": "Deadstock with tags. Never worn.", "description": "Late 80s Navy Arctic line from Massimo Osti's Boneville. Drawcord hood, brass zip, stamped Navy Arctic buttons and four bellows pockets.", "stripeLink": "https://buy.stripe.com/3cI8wO8tGf5RejzaTp8ww00", "sold": false, "images": 6},
  {"slug": "boneville-bnv-jacket-grey-hidden-hood", "brand": "Boneville", "title": "Boneville BNV jacket, grey with hidden hood", "price": 345, "size": "IT 52 (roomy)", "measurements": {"Pit to pit": "25\"", "Length": "29\""}, "condition": "Deadstock with tags. Never worn.", "description": "Coated cotton in dove grey with a navy nylon hood packed into the collar. Hidden placket, velcro cuffs. Made in Italy by Sportswear Company.", "stripeLink": "https://buy.stripe.com/00w4gycJW6zl1wNd1x8ww05", "sold": false, "images": 7},
  {"slug": "boneville-rust-field-jacket", "brand": "Boneville", "title": "Boneville field jacket, rust red", "price": 345, "size": "IT 48 (roomy)", "measurements": {"Pit to pit": "26\"", "Length": "31\""}, "condition": "Deadstock with tags. Never worn.", "description": "Crinkled coated cotton in deep rust, four flap pockets with Boneville star studs and a soft pink lining. C.P. Company care label, made in Italy.", "stripeLink": "https://buy.stripe.com/3cIdR85hu0aX2ARd1x8ww06", "sold": false, "images": 8},
  {"slug": "boneville-bnv-hooded-jacket-rust", "brand": "Boneville", "title": "Boneville BNV hooded jacket, rust red", "price": 345, "size": "IT 54 (roomy)", "measurements": {"Pit to pit": "26\"", "Length": "31\""}, "condition": "Deadstock with both tags. Never worn.", "description": "Fixed hood with toggles, BNV buttons and big patch pockets in a dry, shower-resistant cotton blend. Sportswear Company label, made in Italy.", "stripeLink": "https://buy.stripe.com/9B6aEWeS4aPBejz1iP8ww07", "sold": false, "images": 5},
  {"slug": "boneville-work-jacket-navy-cord-collar", "brand": "Boneville", "title": "Boneville work jacket, navy with mustard cord collar", "price": 345, "size": "IT 50", "measurements": {"Pit to pit": "25\"", "Length": "27\""}, "condition": "Deadstock with tags. Never worn.", "description": "Navy chore jacket with a mustard corduroy collar, star buttons and adjustable back tabs. Made by C.P. Company in Italy.", "stripeLink": "https://buy.stripe.com/9B63cuaBO1f1ejz9Pl8ww08", "sold": false, "images": 6},
  {"slug": "cp-company-a1-bomber-tobacco", "brand": "C.P. Company", "title": "Vintage C.P. Company A-1 bomber, tobacco brown", "price": 160, "size": "IT 54", "measurements": {"Pit to pit": "26\"", "Length": "26\""}, "condition": "Good used condition. Washed, faded tone and a small mark on the front.", "description": "Osti's classic A-1 flight jacket shape in faded cotton nylon. Button-up rib collar, flap pockets, olive mesh lining. Sportswear Company era, made in Italy.", "stripeLink": "", "sold": true, "images": 5},
  {"slug": "cp-company-a1-bomber-turquoise", "brand": "C.P. Company", "title": "C.P. Company A-1 bomber, turquoise", "price": 150, "size": "IT 54", "measurements": {"Pit to pit": "25\"", "Length": "27\""}, "condition": "Good used condition, with a few light marks.", "description": "Garment-dyed turquoise cotton nylon in the A-1 flight shape, with branded studs and the illustrated-man label.", "stripeLink": "https://buy.stripe.com/8x2cN44dq3n9ejz2mT8ww09", "sold": false, "images": 5},
  {"slug": "belstaff-field-jacket-mustard", "brand": "Belstaff", "title": "Vintage Belstaff four pocket field jacket, mustard", "price": 150, "size": "XL", "measurements": {"Pit to pit": "25\"", "Length": "26\""}, "condition": "Good used condition, with a few light marks on the shoulders and sleeves.", "description": "Trialmaster-style four pockets, throat strap, check lining and the older 'A Genuine Product' label. A colour you rarely see.", "stripeLink": "https://buy.stripe.com/aFaeVc6ly7Dpejz6D98ww0G", "sold": false, "images": 5},
  {"slug": "nigel-cabourn-lybro-smock-cobalt", "brand": "Nigel Cabourn", "title": "Nigel Cabourn Lybro hooded smock, cobalt blue", "price": 250, "size": "56 (XXL, roomy)", "measurements": {"Pit to pit": "30\"", "Length": "32\""}, "condition": "Very good used condition.", "description": "Bright cobalt twill workwear smock with tape-tie hood, four flap pockets and Lybro metal buttons.", "stripeLink": "https://buy.stripe.com/cNi8wO9xK7Dp1wN7Hd8ww0b", "sold": false, "images": 4},
  {"slug": "nigel-cabourn-utility-flight-jacket", "brand": "Nigel Cabourn", "title": "Nigel Cabourn Utility flight jacket, stone", "price": 250, "size": "XXL", "measurements": {"Pit to pit": "26\"", "Length": "32\""}, "condition": "Good used condition, with light creasing and a few faint marks.", "description": "Flight-suit cut in pale stone cotton with zipped pockets, Cabourn pullers and the military-issue style label.", "stripeLink": "https://buy.stripe.com/cNi00icJW3n97Vb6D98ww0c", "sold": false, "images": 4},
  {"slug": "belstaff-nylon-overshirt-grey", "brand": "Belstaff", "title": "Belstaff nylon overshirt, grey", "price": 150, "size": "3XL", "measurements": {"Pit to pit": "26\"", "Length": "32\""}, "condition": "Very good used condition.", "description": "Light grey crinkle nylon with a two-way zip, mesh-front chest pocket and the phoenix patch. A good spring layer.", "stripeLink": "https://buy.stripe.com/4gMfZg7pC9LxgrHbXt8ww0d", "sold": false, "images": 4},
  {"slug": "belstaff-bomber-navy", "brand": "Belstaff", "title": "Vintage Belstaff bomber, navy", "price": 85, "size": "L (fits S/M)", "measurements": {"Pit to pit": "21\"", "Length": "25\""}, "condition": "Good used condition. Light creasing, ribbing slightly faded.", "description": "Navy bomber with grey rib trims, phoenix badge and the older 'Original Since 1924' label.", "stripeLink": "https://buy.stripe.com/aFa00idO00aXa3j1iP8ww0e", "sold": false, "images": 4},
  {"slug": "paul-and-shark-stripe-polo", "brand": "Paul & Shark", "title": "Paul & Shark Yachting striped polo, navy", "price": 40, "size": "2XL (fits XL)", "measurements": {"Pit to pit": "24\"", "Length": "29\""}, "condition": "Very good used condition.", "description": "Navy piqué with royal blue and white bands, shark logo pocket. Made in Italy.", "stripeLink": "", "sold": true, "images": 4},
  {"slug": "belstaff-1924-sweatshirt-navy", "brand": "Belstaff", "title": "Belstaff 1924 sweatshirt, dark navy", "price": 35, "size": "XL (fits M/L)", "measurements": {"Pit to pit": "22\"", "Length": "26\""}, "condition": "Good used condition. Print intact.", "description": "Crew neck with the England 1924 logo and a phoenix on the sleeve.", "stripeLink": "", "sold": true, "images": 4},
  {"slug": "fila-settanta-track-top", "brand": "Fila", "title": "Fila Settanta track top, blue and cream", "price": 35, "size": "3XL (IT 60)", "measurements": {"Pit to pit": "27\"", "Length": "29\""}, "condition": "Very good used condition.", "description": "The Borg-era shape with a tipped rib collar, cream side panels and the F box badge.", "stripeLink": "https://buy.stripe.com/9B6fZgfW82j55N38Lh8ww0f", "sold": false, "images": 4},
  {"slug": "new-balance-k-way-jacket", "brand": "New Balance x K-Way", "title": "New Balance x K-Way packable jacket, grey", "price": 30, "size": "M", "measurements": {"Pit to pit": "23\"", "Length": "27\""}, "condition": "Fair condition. Seam tape peeling inside the hood and collar.", "description": "Lightweight hooded windbreaker with the striped K-Way zip and both logos on the chest.", "stripeLink": "https://buy.stripe.com/7sY7sKcJW8Ht4IZf9F8ww0g", "sold": false, "images": 4},
  {"slug": "lacoste-crew-jumper-blue", "brand": "Lacoste", "title": "Lacoste crew neck jumper, heathered blue", "price": 30, "size": "Size 6 (fits M/L)", "measurements": {"Pit to pit": "20\"", "Length": "24\""}, "condition": "Good used condition.", "description": "Soft wool-feel knit with the green croc and a striped neck trim.", "stripeLink": "", "sold": true, "images": 4},
  {"slug": "diesel-western-shirt-grey", "brand": "Diesel", "title": "Diesel western pearl snap shirt, washed grey", "price": 22, "size": "M", "measurements": {"Pit to pit": "22\"", "Length": "29\""}, "condition": "Good used condition. Garment dyed, naturally faded.", "description": "Y2K Diesel with pearl snaps, western yokes and flap chest pockets.", "stripeLink": "https://buy.stripe.com/6oU14meS49Lx6R72mT8ww0h", "sold": false, "images": 4},
  {"slug": "barbour-polo-sage", "brand": "Barbour", "title": "Barbour polo shirt, sage green", "price": 18, "size": "L", "measurements": {"Pit to pit": "21\"", "Length": "30\""}, "condition": "Good used condition.", "description": "Soft jersey polo with a tonal shield logo and tartan inside the placket.", "stripeLink": "https://buy.stripe.com/7sY9ASaBO1f1ejz6D98ww0i", "sold": false, "images": 4},
  {"slug": "stone-island-tote-olive", "brand": "Stone Island", "title": "Stone Island canvas tote, olive", "price": 150, "size": "One size", "measurements": {}, "condition": "Good used condition. Print has a worn-in, chalky finish.", "description": "Big compass logo tote in classic olive, with long shoulder handles. Made in Italy.", "stripeLink": "https://buy.stripe.com/3cIbJ0aBO8Ht1wN5z58ww0j", "sold": false, "images": 4},
  {"slug": "stone-island-tote-blue", "brand": "Stone Island", "title": "Stone Island canvas tote, blue", "price": 150, "size": "One size", "measurements": {"Width": "22\"", "Height": "26\""}, "condition": "Good used condition. Print has a worn-in, chalky finish.", "description": "Big compass logo tote with long shoulder handles. Made in Italy.", "stripeLink": "", "sold": true, "images": 4},
  {"slug": "adidas-dublin-city-series-2023", "brand": "Adidas", "title": "Adidas Dublin City Series 2023", "price": 95, "size": "UK 7", "measurements": {}, "condition": "Very good used condition. Original box and two spare sets of laces.", "description": "Royal blue suede, solar red stripes and a gum sole. GY7384.", "stripeLink": "https://buy.stripe.com/dRm9ASaBO5vh4IZ0eL8ww0k", "sold": false, "images": 7},
  {"slug": "adidas-kopenhagen-2011", "brand": "Adidas", "title": "Adidas Kopenhagen 2011, burgundy and gold", "price": 90, "size": "UK 7", "measurements": {}, "condition": "Good used condition. Soles slightly yellowed. Original box.", "description": "Burgundy suede with metallic gold stripes on a white cupsole. G46077.", "stripeLink": "https://buy.stripe.com/bJebJ07pCcXJcbr9Pl8ww0l", "sold": false, "images": 6},
  {"slug": "adidas-jamaica-island-series", "brand": "Adidas", "title": "Adidas Jamaica Island Series, yellow and black", "price": 80, "size": "UK 7", "measurements": {}, "condition": "Very good used condition. Original box.", "description": "Bright yellow suede, black stripes and sole. B26386.", "stripeLink": "https://buy.stripe.com/3cIcN4h0cf5R1wN6D98ww0m", "sold": false, "images": 3},
  {"slug": "adidas-rotterdam-00", "brand": "Adidas", "title": "Adidas Rotterdam 00, off white", "price": 80, "size": "UK 7", "measurements": {}, "condition": "Excellent, barely worn. Original box.", "description": "Off-white suede with blue and red edged stripes. IH4776.", "stripeLink": "https://buy.stripe.com/fZu7sK39m8Htejz2mT8ww0n", "sold": false, "images": 3},
  {"slug": "adidas-berlin-city-series-2022", "brand": "Adidas", "title": "Adidas Berlin City Series 2022", "price": 80, "size": "UK 7", "measurements": {}, "condition": "Very good used condition. Original box.", "description": "Navy suede, light blue stripes and a gum sole. GY7446.", "stripeLink": "https://buy.stripe.com/eVqaEWfW8bTFgrHd1x8ww0o", "sold": false, "images": 4},
  {"slug": "adidas-zx-500-rs", "brand": "Adidas", "title": "Adidas ZX 500 RS, grey cream red", "price": 80, "size": "UK 7", "measurements": {}, "condition": "Brand new with tags. Original box.", "description": "80s runner reissue in grey suede and cream mesh with a red heel tab. IH7271.", "stripeLink": "https://buy.stripe.com/4gMfZgeS42j5fnD6D98ww0p", "sold": false, "images": 6},
  {"slug": "adidas-milano-2016", "brand": "Adidas", "title": "Adidas Milano 2016, brown and tan", "price": 75, "size": "UK 7", "measurements": {}, "condition": "Very good used condition. Replacement box.", "description": "Rich brown suede, tan stripes and a gum sole. BB0440.", "stripeLink": "https://buy.stripe.com/bJe14m5hu4rd0sJ9Pl8ww0q", "sold": false, "images": 5},
  {"slug": "adidas-samoa-2015", "brand": "Adidas", "title": "Adidas Samoa 2015, burgundy", "price": 70, "size": "UK 7", "measurements": {}, "condition": "Very good used condition. Original box, crushed on one side.", "description": "Burgundy suede, white stripes and a gum cupsole. M17127.", "stripeLink": "https://buy.stripe.com/14A14m11e2j5a3j1iP8ww0r", "sold": false, "images": 4},
  {"slug": "adidas-indoor-super-2018", "brand": "Adidas", "title": "Adidas Indoor Super, navy", "price": 65, "size": "UK 7", "measurements": {}, "condition": "Very good used condition. Replacement box.", "description": "Navy suede and nylon, white stripes and a gum indoor sole. B41522.", "stripeLink": "https://buy.stripe.com/7sYeVcbFS2j50sJ7Hd8ww0s", "sold": false, "images": 5},
  {"slug": "adidas-samba-orchard", "brand": "Adidas", "title": "Adidas Samba Orchard, navy", "price": 65, "size": "UK 7", "measurements": {}, "condition": "Very good used condition. Original box.", "description": "Tonal navy leather and suede with a red heel tab.", "stripeLink": "https://buy.stripe.com/00wdR8h0c3n93EV2mT8ww0t", "sold": false, "images": 2},
  {"slug": "adidas-cancun", "brand": "Adidas", "title": "Adidas Cancun, sage and brown", "price": 65, "size": "UK 7", "measurements": {}, "condition": "Good used condition, light marks on the toes. Original box.", "description": "Pale sage suede, brown stripes and a dark brown sole. M19502.", "stripeLink": "https://buy.stripe.com/dRmfZgaBO0aX1wN2mT8ww0u", "sold": false, "images": 2},
  {"slug": "adidas-tahiti-island-series", "brand": "Adidas", "title": "Adidas Tahiti Island Series, sky blue", "price": 65, "size": "UK 7", "measurements": {}, "condition": "Good used condition, some fading on the toes. Original box.", "description": "Sky blue suede, navy stripes and a navy sole. B25754.", "stripeLink": "https://buy.stripe.com/8x214mh0cf5R6R7f9F8ww0v", "sold": false, "images": 2},
  {"slug": "adidas-akando-atr", "brand": "Adidas", "title": "Adidas Akando ATR mid, grey", "price": 65, "size": "UK 7", "measurements": {}, "condition": "Brand new with tags. Replacement box.", "description": "Winter mid-top with rope laces, speed hooks and a chunky ribbed toe.", "stripeLink": "https://buy.stripe.com/7sY00i39mcXJejz0eL8ww0w", "sold": false, "images": 3},
  {"slug": "adidas-oregon-2004", "brand": "Adidas", "title": "Adidas Oregon 2004, white and navy", "price": 60, "size": "UK 7", "measurements": {}, "condition": "Good used condition. Midsoles yellowed with age. Original box.", "description": "White leather runner with navy stripes and grey suede overlays.", "stripeLink": "https://buy.stripe.com/00w3cu9xK2j5a3j4v18ww0x", "sold": false, "images": 3},
  {"slug": "adidas-bermuda-2016", "brand": "Adidas", "title": "Adidas Bermuda 2016, clear brown", "price": 55, "size": "UK 7.5", "measurements": {}, "condition": "Fair condition, light marks on the toes. Original box, worn.", "description": "Pale suede with light brown stripes and a gum sole. BB5269.", "stripeLink": "https://buy.stripe.com/dRm28q7pC9Lx6R71iP8ww0y", "sold": false, "images": 8}
];
