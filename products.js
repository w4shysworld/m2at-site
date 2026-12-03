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
  },
  {"slug": "stone-island-nylon-metal-smock", "brand": "Stone Island", "title": "Stone Island Nylon Metal hooded smock, petrol blue", "price": 240, "size": "L (roomy cut)", "measurements": {"Pit to pit": "25\"", "Length": "30\""}, "condition": "Good used condition.", "description": "Crinkled iridescent Nylon Metal that shifts from petrol blue to slate. Diagonal neck zip, chest pouch, bellows cargo pockets and the detachable badge. Certilogo tagged.", "stripeLink": "", "sold": false, "images": 6},
  {"slug": "boneville-navy-arctic-field-jacket", "brand": "Boneville", "title": "Boneville Navy Arctic hooded field jacket, green", "price": 220, "size": "IT 50 (roomy)", "measurements": {"Pit to pit": "26\"", "Length": "29\""}, "condition": "Deadstock with tags. Never worn.", "description": "Late 80s Navy Arctic line from Massimo Osti's Boneville. Drawcord hood, brass zip, stamped Navy Arctic buttons and four bellows pockets.", "stripeLink": "", "sold": false, "images": 6},
  {"slug": "boneville-bnv-jacket-grey-hidden-hood", "brand": "Boneville", "title": "Boneville BNV jacket, grey with hidden hood", "price": 200, "size": "IT 52 (roomy)", "measurements": {"Pit to pit": "25\"", "Length": "29\""}, "condition": "Deadstock with tags. Never worn.", "description": "Coated cotton in dove grey with a navy nylon hood packed into the collar. Hidden placket, velcro cuffs. Made in Italy by Sportswear Company.", "stripeLink": "", "sold": false, "images": 7},
  {"slug": "boneville-rust-field-jacket", "brand": "Boneville", "title": "Boneville field jacket, rust red", "price": 200, "size": "IT 48 (roomy)", "measurements": {"Pit to pit": "26\"", "Length": "31\""}, "condition": "Deadstock with tags. Never worn.", "description": "Crinkled coated cotton in deep rust, four flap pockets with Boneville star studs and a soft pink lining. C.P. Company care label, made in Italy.", "stripeLink": "", "sold": false, "images": 8},
  {"slug": "boneville-bnv-hooded-jacket-rust", "brand": "Boneville", "title": "Boneville BNV hooded jacket, rust red", "price": 200, "size": "IT 54 (roomy)", "measurements": {"Pit to pit": "26\"", "Length": "31\""}, "condition": "Deadstock with both tags. Never worn.", "description": "Fixed hood with toggles, BNV buttons and big patch pockets in a dry, shower-resistant cotton blend. Sportswear Company label, made in Italy.", "stripeLink": "", "sold": false, "images": 5},
  {"slug": "boneville-work-jacket-navy-cord-collar", "brand": "Boneville", "title": "Boneville work jacket, navy with mustard cord collar", "price": 190, "size": "IT 50", "measurements": {"Pit to pit": "25\"", "Length": "27\""}, "condition": "Deadstock with tags. Never worn.", "description": "Navy chore jacket with a mustard corduroy collar, star buttons and adjustable back tabs. Made by C.P. Company in Italy.", "stripeLink": "", "sold": false, "images": 6},
  {"slug": "cp-company-a1-bomber-tobacco", "brand": "C.P. Company", "title": "Vintage C.P. Company A-1 bomber, tobacco brown", "price": 160, "size": "IT 54", "measurements": {"Pit to pit": "26\"", "Length": "26\""}, "condition": "Good used condition. Washed, faded tone and a small mark on the front.", "description": "Osti's classic A-1 flight jacket shape in faded cotton nylon. Button-up rib collar, flap pockets, olive mesh lining. Sportswear Company era, made in Italy.", "stripeLink": "", "sold": false, "images": 5},
  {"slug": "cp-company-a1-bomber-turquoise", "brand": "C.P. Company", "title": "C.P. Company A-1 bomber, turquoise", "price": 150, "size": "IT 54", "measurements": {"Pit to pit": "25\"", "Length": "27\""}, "condition": "Good used condition, with a few light marks.", "description": "Garment-dyed turquoise cotton nylon in the A-1 flight shape, with branded studs and the illustrated-man label.", "stripeLink": "", "sold": false, "images": 5},
  {"slug": "belstaff-field-jacket-mustard", "brand": "Belstaff", "title": "Vintage Belstaff four pocket field jacket, mustard", "price": 110, "size": "XL", "measurements": {"Pit to pit": "25\"", "Length": "26\""}, "condition": "Good used condition, with a few light marks on the shoulders and sleeves.", "description": "Trialmaster-style four pockets, throat strap, check lining and the older 'A Genuine Product' label. A colour you rarely see.", "stripeLink": "", "sold": false, "images": 5},
  {"slug": "nigel-cabourn-lybro-smock-cobalt", "brand": "Nigel Cabourn", "title": "Nigel Cabourn Lybro hooded smock, cobalt blue", "price": 110, "size": "56 (XXL, roomy)", "measurements": {"Pit to pit": "30\"", "Length": "32\""}, "condition": "Very good used condition.", "description": "Bright cobalt twill workwear smock with tape-tie hood, four flap pockets and Lybro metal buttons.", "stripeLink": "", "sold": false, "images": 4},
  {"slug": "nigel-cabourn-utility-flight-jacket", "brand": "Nigel Cabourn", "title": "Nigel Cabourn Utility flight jacket, stone", "price": 90, "size": "XXL", "measurements": {"Pit to pit": "26\"", "Length": "32\""}, "condition": "Good used condition, with light creasing and a few faint marks.", "description": "Flight-suit cut in pale stone cotton with zipped pockets, Cabourn pullers and the military-issue style label.", "stripeLink": "", "sold": false, "images": 4},
  {"slug": "belstaff-nylon-overshirt-grey", "brand": "Belstaff", "title": "Belstaff nylon overshirt, grey", "price": 70, "size": "3XL", "measurements": {"Pit to pit": "26\"", "Length": "32\""}, "condition": "Very good used condition.", "description": "Light grey crinkle nylon with a two-way zip, mesh-front chest pocket and the phoenix patch. A good spring layer.", "stripeLink": "", "sold": false, "images": 4},
  {"slug": "belstaff-bomber-navy", "brand": "Belstaff", "title": "Vintage Belstaff bomber, navy", "price": 60, "size": "L (fits S/M)", "measurements": {"Pit to pit": "21\"", "Length": "25\""}, "condition": "Good used condition. Light creasing, ribbing slightly faded.", "description": "Navy bomber with grey rib trims, phoenix badge and the older 'Original Since 1924' label.", "stripeLink": "", "sold": false, "images": 4},
  {"slug": "paul-and-shark-stripe-polo", "brand": "Paul & Shark", "title": "Paul & Shark Yachting striped polo, navy", "price": 40, "size": "2XL (fits XL)", "measurements": {"Pit to pit": "24\"", "Length": "29\""}, "condition": "Very good used condition.", "description": "Navy piqué with royal blue and white bands, shark logo pocket. Made in Italy.", "stripeLink": "", "sold": false, "images": 4},
  {"slug": "belstaff-1924-sweatshirt-navy", "brand": "Belstaff", "title": "Belstaff 1924 sweatshirt, dark navy", "price": 35, "size": "XL (fits M/L)", "measurements": {"Pit to pit": "22\"", "Length": "26\""}, "condition": "Good used condition. Print intact.", "description": "Crew neck with the England 1924 logo and a phoenix on the sleeve.", "stripeLink": "", "sold": false, "images": 4},
  {"slug": "fila-settanta-track-top", "brand": "Fila", "title": "Fila Settanta track top, blue and cream", "price": 35, "size": "3XL (IT 60)", "measurements": {"Pit to pit": "27\"", "Length": "29\""}, "condition": "Very good used condition.", "description": "The Borg-era shape with a tipped rib collar, cream side panels and the F box badge.", "stripeLink": "", "sold": false, "images": 4},
  {"slug": "new-balance-k-way-jacket", "brand": "New Balance x K-Way", "title": "New Balance x K-Way packable jacket, grey", "price": 30, "size": "M", "measurements": {"Pit to pit": "23\"", "Length": "27\""}, "condition": "Fair condition. Seam tape peeling inside the hood and collar.", "description": "Lightweight hooded windbreaker with the striped K-Way zip and both logos on the chest.", "stripeLink": "", "sold": false, "images": 4},
  {"slug": "lacoste-crew-jumper-blue", "brand": "Lacoste", "title": "Lacoste crew neck jumper, heathered blue", "price": 30, "size": "Size 6 (fits M/L)", "measurements": {"Pit to pit": "20\"", "Length": "24\""}, "condition": "Good used condition.", "description": "Soft wool-feel knit with the green croc and a striped neck trim.", "stripeLink": "", "sold": false, "images": 4},
  {"slug": "cedarwood-state-collared-sweatshirt", "brand": "Cedarwood State", "title": "Vintage Cedarwood State collared sweatshirt, navy", "price": 25, "size": "M (roomy)", "measurements": {"Pit to pit": "25\"", "Length": "28\""}, "condition": "Good used condition.", "description": "Late 80s to early 90s, made in Portugal. Tipped collar, red placket and an embroidered crest pocket.", "stripeLink": "", "sold": false, "images": 5},
  {"slug": "bhs-utility-waistcoat-oatmeal", "brand": "BHS", "title": "Vintage BHS utility waistcoat, oatmeal", "price": 25, "size": "L (roomy)", "measurements": {"Pit to pit": "24\"", "Length": "27\""}, "condition": "Good used condition.", "description": "Linen-look weave, horn-effect buttons, flap pockets and a check lining. Old BHS Quality Menswear label.", "stripeLink": "", "sold": false, "images": 5},
  {"slug": "diesel-western-shirt-grey", "brand": "Diesel", "title": "Diesel western pearl snap shirt, washed grey", "price": 22, "size": "M", "measurements": {"Pit to pit": "22\"", "Length": "29\""}, "condition": "Good used condition. Garment dyed, naturally faded.", "description": "Y2K Diesel with pearl snaps, western yokes and flap chest pockets.", "stripeLink": "", "sold": false, "images": 4},
  {"slug": "looney-tunes-tapestry-waistcoat", "brand": "Looney Tunes", "title": "Vintage 90s Looney Tunes tapestry waistcoat", "price": 20, "size": "Fits S/M", "measurements": {"Pit to pit": "20\"", "Length": "21\""}, "condition": "Good used condition.", "description": "All-over Bugs, Taz, Tweety and Daffy tapestry with filigree buttons and a tie back.", "stripeLink": "", "sold": false, "images": 4},
  {"slug": "barbour-polo-sage", "brand": "Barbour", "title": "Barbour polo shirt, sage green", "price": 18, "size": "L", "measurements": {"Pit to pit": "21\"", "Length": "30\""}, "condition": "Good used condition.", "description": "Soft jersey polo with a tonal shield logo and tartan inside the placket.", "stripeLink": "", "sold": false, "images": 4},
  {"slug": "stone-island-tote-blue", "brand": "Stone Island", "title": "Stone Island canvas tote, blue", "price": 150, "size": "One size", "measurements": {"Width": "22\"", "Height": "26\""}, "condition": "Good used condition. Print has a worn-in, chalky finish.", "description": "Big compass logo tote with long shoulder handles. Made in Italy.", "stripeLink": "", "sold": false, "images": 4},
  {"slug": "adidas-dublin-city-series-2023", "brand": "Adidas", "title": "Adidas Dublin City Series 2023", "price": 75, "size": "UK 7", "measurements": {}, "condition": "Very good used condition. Original box and two spare sets of laces.", "description": "Royal blue suede, solar red stripes and a gum sole. GY7384.", "stripeLink": "", "sold": false, "images": 7},
  {"slug": "adidas-kopenhagen-2011", "brand": "Adidas", "title": "Adidas Kopenhagen 2011, burgundy and gold", "price": 70, "size": "UK 7", "measurements": {}, "condition": "Good used condition. Soles slightly yellowed. Original box.", "description": "Burgundy suede with metallic gold stripes on a white cupsole. G46077.", "stripeLink": "", "sold": false, "images": 6},
  {"slug": "adidas-jamaica-island-series", "brand": "Adidas", "title": "Adidas Jamaica Island Series, yellow and black", "price": 60, "size": "UK 7", "measurements": {}, "condition": "Very good used condition. Original box.", "description": "Bright yellow suede, black stripes and sole. B26386.", "stripeLink": "", "sold": false, "images": 3},
  {"slug": "adidas-rotterdam-00", "brand": "Adidas", "title": "Adidas Rotterdam 00, off white", "price": 60, "size": "UK 7", "measurements": {}, "condition": "Excellent, barely worn. Original box.", "description": "Off-white suede with blue and red edged stripes. IH4776.", "stripeLink": "", "sold": false, "images": 3},
  {"slug": "adidas-berlin-city-series-2022", "brand": "Adidas", "title": "Adidas Berlin City Series 2022", "price": 60, "size": "UK 7", "measurements": {}, "condition": "Very good used condition. Original box.", "description": "Navy suede, light blue stripes and a gum sole. GY7446.", "stripeLink": "", "sold": false, "images": 4},
  {"slug": "adidas-zx-500-rs", "brand": "Adidas", "title": "Adidas ZX 500 RS, grey cream red", "price": 60, "size": "UK 7", "measurements": {}, "condition": "Brand new with tags. Original box.", "description": "80s runner reissue in grey suede and cream mesh with a red heel tab. IH7271.", "stripeLink": "", "sold": false, "images": 6},
  {"slug": "adidas-milano-2016", "brand": "Adidas", "title": "Adidas Milano 2016, brown and tan", "price": 55, "size": "UK 7", "measurements": {}, "condition": "Very good used condition. Replacement box.", "description": "Rich brown suede, tan stripes and a gum sole. BB0440.", "stripeLink": "", "sold": false, "images": 5},
  {"slug": "adidas-samoa-2015", "brand": "Adidas", "title": "Adidas Samoa 2015, burgundy", "price": 50, "size": "UK 7", "measurements": {}, "condition": "Very good used condition. Original box, crushed on one side.", "description": "Burgundy suede, white stripes and a gum cupsole. M17127.", "stripeLink": "", "sold": false, "images": 4},
  {"slug": "adidas-indoor-super-2018", "brand": "Adidas", "title": "Adidas Indoor Super, navy", "price": 45, "size": "UK 7", "measurements": {}, "condition": "Very good used condition. Replacement box.", "description": "Navy suede and nylon, white stripes and a gum indoor sole. B41522.", "stripeLink": "", "sold": false, "images": 5},
  {"slug": "adidas-samba-orchard", "brand": "Adidas", "title": "Adidas Samba Orchard, navy", "price": 45, "size": "UK 7", "measurements": {}, "condition": "Very good used condition. Original box.", "description": "Tonal navy leather and suede with a red heel tab.", "stripeLink": "", "sold": false, "images": 2},
  {"slug": "adidas-cancun", "brand": "Adidas", "title": "Adidas Cancun, sage and brown", "price": 45, "size": "UK 7", "measurements": {}, "condition": "Good used condition, light marks on the toes. Original box.", "description": "Pale sage suede, brown stripes and a dark brown sole. M19502.", "stripeLink": "", "sold": false, "images": 2},
  {"slug": "adidas-tahiti-island-series", "brand": "Adidas", "title": "Adidas Tahiti Island Series, sky blue", "price": 45, "size": "UK 7", "measurements": {}, "condition": "Good used condition, some fading on the toes. Original box.", "description": "Sky blue suede, navy stripes and a navy sole. B25754.", "stripeLink": "", "sold": false, "images": 2},
  {"slug": "adidas-akando-atr", "brand": "Adidas", "title": "Adidas Akando ATR mid, grey", "price": 45, "size": "UK 7", "measurements": {}, "condition": "Brand new with tags. Replacement box.", "description": "Winter mid-top with rope laces, speed hooks and a chunky ribbed toe.", "stripeLink": "", "sold": false, "images": 3},
  {"slug": "adidas-oregon-2004", "brand": "Adidas", "title": "Adidas Oregon 2004, white and navy", "price": 40, "size": "UK 7", "measurements": {}, "condition": "Good used condition. Midsoles yellowed with age. Original box.", "description": "White leather runner with navy stripes and grey suede overlays.", "stripeLink": "", "sold": false, "images": 3},
  {"slug": "adidas-bermuda-2016", "brand": "Adidas", "title": "Adidas Bermuda 2016, clear brown", "price": 35, "size": "UK 7.5", "measurements": {}, "condition": "Fair condition, light marks on the toes. Original box, worn.", "description": "Pale suede with light brown stripes and a gum sole. BB5269.", "stripeLink": "", "sold": false, "images": 8}
];
