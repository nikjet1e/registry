/* ==========================================================================
   BABY REGISTRY — the only file you need to edit.

   • To mark something as bought: change  taken: false  to  taken: true
   • To tag a favourite:          change  mostWanted: false  to  true
   • To show how many you'd like: fill in  want: "about 6"
   • To put a note on several lines: write \\n where each new line starts,
                                  for example  note: "1st choice: Oat\\n2nd choice: Almond"
   • To change a shop link:       edit the url inside shops: [...]
                                  Shops show in the order listed. A name starting
                                  with "Search" shows as a small button underneath.
   • Product photos:              drop a file named <id>.jpg into the images
                                  folder (for example images/bouncer.jpg)

   Keep the commas and quote marks exactly as they are.
   ========================================================================== */

window.REGISTRY = {

  settings: {
    parents: "Mathu & Nikhil",
    arriving: "March 2027",

    // WhatsApp numbers: country code + number, digits only, no + or spaces.
    // Example: "60123456789". Leave "" and WhatsApp will ask the guest to pick a contact.
    whatsapp: {
      Nikhil: "60123907654",
      Mathu: "60126782845"
    },

    // The "Good for a group gift" tag shows on products priced at or above this (RM).
    groupGiftFrom: 500
  },

  /* ---------- Pick whatever you love (no brands, no links) ---------- */
  open: [
    {
      id: "swaddles",
      title: "Swaddles and cloths",
      rules: ["100% cotton where possible", "As little polyester as possible"],
      items: [
        { id: "swaddle-sacks",  name: "Zip-up swaddle sacks",    detail: "Lightweight, not weighted", want: "", taken: false },
        { id: "muslins",        name: "Muslin swaddle blankets", detail: "",                          want: "", taken: false },
        { id: "burp-cloths",    name: "Burp cloths",             detail: "",                          want: "", taken: false },
        { id: "hooded-towels",  name: "Hooded towels",           detail: "",                          want: "", taken: false }
      ]
    },
    {
      id: "clothes-0-3",
      title: "Baby clothes: 0–3 months",
      rules: ["No “Newborn” or “NB” sizes, please", "100% cotton where possible"],
      items: [
        { id: "onesies-0-3",    name: "Short-sleeve onesies",   detail: "Size 0–3 months", want: "", taken: false },
        { id: "sleepsuits-0-3", name: "Long-sleeve sleepsuits", detail: "Size 0–3 months. Zip all the way down, or a 2-way zip", want: "", taken: false }
      ]
    },
    {
      id: "clothes-3-9",
      title: "Baby clothes: 3–9 months",
      rules: ["Any size from 3–6 or 6–9 months", "A mix of sizes helps", "100% cotton where possible"],
      items: [
        { id: "onesies-3-9",    name: "Short-sleeve onesies",   detail: "Size 3–6 or 6–9 months", want: "", taken: false },
        { id: "sleepsuits-3-9", name: "Long-sleeve sleepsuits", detail: "Size 3–6 or 6–9 months. Zip all the way down, or a 2-way zip", want: "", taken: false }
      ]
    }
  ],

  /* ---------- Specific items ----------
     approx is the rough price in RM. Guests never see it; it only decides
     the price band and whether the group-gift tag shows.              */
  products: [
    {
      id: "crib", kind: "Bedside crib", name: "Chicco Next2Me Forever (Oat)",
      approx: 1699, mostWanted: false, taken: true,
      note: "1st choice: Oat (pictured)\n2nd choice: Almond\n3rd choice: Moon Grey",
      shops: [
        // Listed cheapest first, by the prices seen on 28 Dec 2026 (prices are not shown on the site).
        { name: "Babydash",           url: "https://www.babydash.com.my/catalogsearch/result/?q=Chicco%3A+Next2Me+Forever" },   // RM1,699
        { name: "Chicco Malaysia",    url: "https://chiccomalaysia.com/products/next2me-forever" },                               // RM1,799
        { name: "The Baby Store",     url: "https://thebabystore.com.my/product/chicco-next2me-forever-the-ultimate-3-in-1-sleep-time-solution/" }, // RM1,799
        { name: "Jumping Baby Jacks", url: "https://jumpingbabyjacks.com/product/sku-a-cc-nxt2m-frvr-unit-8942" },               // RM1,799
        { name: "Shopee Mall",        url: "https://shopee.com.my/Chicco-Next2Me-Forever-(Included-Mattress)-3-in-1-Baby-Cot-Co-Sleep-Standalone-Toddler-Floor-Bed-Newborn-22kg-i.92533264.1790443598" }, // RM2,249
        { name: "Search Shopee",      url: "https://shopee.com.my/search?keyword=Chicco%20Next2Me%20Forever" },
        { name: "Search Lazada",      url: "https://www.lazada.com.my/catalog/?q=Chicco%20Next2Me%20Forever" }
      ]
    },
    {
      id: "monitor", kind: "Video monitor", name: "eufy Baby Monitor E21",
      approx: 999, mostWanted: false, taken: false,
      note: "Often sold out, so try the two searches first.",
      shops: [
        // big: true makes a Search link a full-width row; small: true makes a shop a small button underneath.
        { name: "Search Shopee",       big: true,   url: "https://shopee.com.my/search?keyword=eufy%20baby%20monitor%20E21" },
        { name: "Search Lazada",       big: true,   url: "https://www.lazada.com.my/catalog/?q=eufy%20baby%20monitor%20E21" },
        { name: "eufy on Shopee Mall", small: true, url: "https://shopee.com.my/Anker-eufy-E21-Baby-Monitor-4K-UHD-with-8x-Zoom-Hybrid-Monitoring-with-AI-Detection-24-7-Recording-with-Local-Storage-i.1602526122.42412439921" }, // RM899.10 after voucher, sold out 28 Dec
        { name: "Babydash",            small: true, url: "https://www.babydash.com.my/eufy-baby-monitor-e21.html" }  // RM999, out of stock 28 Dec
      ]
    },
    {
      id: "highchair", kind: "High chair", name: "Abiie Beyond Junior Y High Chair (Misty Grey + Dove Grey)",
      approx: 999, mostWanted: false, taken: false,
      note: "Colour: Misty Grey frame with Dove Grey cushion (pictured)",
      shops: [
        // Listed cheapest first, by the prices seen on 28 Dec 2026 for this chair in another colour.
        { name: "Babydash",       url: "https://www.babydash.com.my/brand/abiie.html" },                          // RM999 (Natural Olive)
        { name: "Abiie Malaysia", url: "https://my.abiie.com/products/beyond-junior-tyk-high-chair" },           // RM1,199
        { name: "Search Shopee",  url: "https://shopee.com.my/search?keyword=Abiie%20Beyond%20Junior%20Y%20high%20chair%20grey" },
        { name: "Search Lazada",  url: "https://www.lazada.com.my/catalog/?q=Abiie%20Beyond%20Junior%20Y%20high%20chair%20grey" }
      ]
    },
    {
      id: "playmat", kind: "Play mat", name: "MyLo LUXE Foldable Play Mat (Grey / Beige)",
      approx: 540, mostWanted: false, taken: false,
      note: "Size: 200 x 140 cm\nHard to find in stock, so try the two searches first.",
      shops: [
        { name: "Search Shopee", big: true,   url: "https://shopee.com.my/search?keyword=MyLo%20LUXE%20foldable%20play%20mat%20200x140" },
        { name: "Search Lazada", big: true,   url: "https://www.lazada.com.my/catalog/?q=MyLo%20LUXE%20foldable%20play%20mat%20200x140" },
        { name: "Babydash",      small: true, url: "https://www.babydash.com.my/mylo-luxe-foldable-baby-play-mat-200x140x4cm-white-grey.html" }  // RM580, White/Grey, out of stock 28 Dec
      ]
    },
    {
      id: "babybjorn", kind: "Bouncer", name: "BabyBjörn Bouncer Balance Soft (Silver/White, Mesh)",
      approx: 999, mostWanted: false, taken: false,
      note: "Mesh fabric, please.",
      shops: [
        // Listed cheapest first, by the prices seen on 28 Dec 2026 (prices are not shown on the site).
        { name: "Babydash",             url: "https://www.babydash.com.my/babybjorn-bouncer-balance-soft-mesh-grey-frame-silver-white.html" },                 // RM999, in stock
        { name: "Mothercare",           url: "https://www.mothercare.com.my/products/babybja-rn-bouncer-balance-soft-mesh-grey-frame?variant=46662252462326" }, // RM999, free travel bag
        { name: "Mothercare on Shopee", url: "https://shopee.com.my/BabyBjorn-Bouncer-Balance-Soft-Mesh-Grey-Frame-Assorted-Colours-i.373451462.40537332979" }, // RM1,177 after voucher
        { name: "Search Shopee",        url: "https://shopee.com.my/search?keyword=BabyBjorn%20Bouncer%20Balance%20Soft%20mesh%20silver%20white" },
        { name: "Search Lazada",        url: "https://www.lazada.com.my/catalog/?q=BabyBjorn%20Bouncer%20Balance%20Soft%20mesh%20silver%20white" }
      ]
    },
    {
      id: "pail", kind: "Diaper pail", name: "Ubbi Steel Diaper Pail (Taupe)",
      approx: 350, mostWanted: false, taken: false,
      note: "1st choice: Taupe (pictured)\n2nd choice: Matte Taupe\n3rd choice: Matte White",
      shops: [
        // Listed cheapest first, by the prices seen on 28 Dec 2026 (prices are not shown on the site).
        { name: "Baby Central on Shopee", url: "https://shopee.com.my/Ubbi-Diaper-Pail-Made-of-steel-to-achieve-maximum-odor-control-Holds-up-to-55-diapers-No-special-bags-needed-i.413985465.13081486473" }, // RM350.12 after voucher; Matte Taupe, Matte White, Matte Black in stock
        { name: "Ubbi on Lazada",         url: "https://www.lazada.com.my/ubbi/" },                                   // from RM364.67 (The Baby Place), RM399 (Jumping Baby Jacks), RM449 (First Few Years)
        { name: "Baby & Co",              url: "https://babyandcomalaysia.com.my/products/ubbi-diaper-pail" },        // RM449
        { name: "Babydash", small: true,  url: "https://www.babydash.com.my/brand/ubbi.html" },                       // RM339, every colour out of stock 28 Dec
        { name: "Search Shopee",          url: "https://shopee.com.my/search?keyword=Ubbi%20steel%20diaper%20pail" }
      ]
    },
    {
      id: "pillow", kind: "Nursing pillow", name: "My Brest Friend Nursing Pillow (Original, Horizon)",
      approx: 239, mostWanted: false, taken: false,
      note: "1st choice: Horizon (blue, pictured)\n2nd choice: Flowing Fans (grey)\nOften sold out, so try the two searches first.",
      shops: [
        { name: "Search Shopee", big: true,   url: "https://shopee.com.my/search?keyword=My%20Brest%20Friend%20nursing%20pillow%20original" },
        { name: "Search Lazada", big: true,   url: "https://www.lazada.com.my/catalog/?q=My%20Brest%20Friend%20nursing%20pillow%20original" },
        { name: "Babydash",      small: true, url: "https://www.babydash.com.my/brand/my-brest-friend.html" },                                   // RM239, all prints out of stock 28 Dec
        { name: "Babyland SS2",  small: true, url: "https://babylandss2.com/products/my-brest-friend-nursing-pillow-original-horizon" }        // RM269.10, Horizon sold out 28 Dec
      ]
    },
    {
      id: "nightlight", kind: "Night light", name: "bbluv Stär Music Box and Night Light",
      approx: 119, mostWanted: false, taken: false,
      note: "",
      shops: [
        // Listed cheapest first, by the prices seen on 28 Dec 2026 (prices are not shown on the site).
        { name: "Ohana Baby Shop on Shopee", url: "https://shopee.com.my/Bbluv-Star-Portable-Music-Box-and-Night-Light-for-Baby-i.112222998.28009452856" }, // RM113.05, 1 left
        { name: "bbluv Malaysia",            url: "https://bbluv.my/products/star-portable-music-box-and-night-light" },                                  // RM119, free shipping in Peninsular Malaysia
        { name: "Babydash",                  url: "https://www.babydash.com.my/bbluv-star-portable-music-box-and-night-light.html" },                     // RM119, 1 left
        { name: "Search Shopee",             url: "https://shopee.com.my/search?keyword=bbluv%20Star%20night%20light%20music%20box" },
        { name: "Search Lazada",             url: "https://www.lazada.com.my/catalog/?q=bbluv%20Star%20night%20light" }
      ]
    },
    {
      id: "changingmat", kind: "Changing mat", name: "Mamas & Papas Changing Mat Essential (Jungle Alphabet)",
      approx: 109, mostWanted: false, taken: false,
      note: "1st choice: Jungle Alphabet (pictured)\n2nd choice: Safari Adventure\n3rd choice: Seal Friends",
      shops: [
        { name: "Mothercare",    url: "https://www.mothercare.com.my/products/mamas-papas-changing-mat-essential" },   // RM109 on 28 Dec; three prints sold out, Safari Adventure and one other in stock
        { name: "Search Shopee", url: "https://shopee.com.my/search?keyword=Mamas%20%26%20Papas%20changing%20mat" },   // a Bunny print was RM273.79 from mamaspapas48.my, not one of our prints
        { name: "Search Lazada", url: "https://www.lazada.com.my/catalog/?q=Mamas%20%26%20Papas%20changing%20mat" }
      ]
    },
    {
      id: "tub", kind: "Bath tub", name: "CUDDLEB NeoSafe Foldable Bath Tub with Stand (Oat)",
      approx: 67, mostWanted: false, taken: false,
      note: "Colour: Oat\nOn Shopee, choose the variation “OATTM StabilityStand”",
      shops: [
        { name: "CUDDLEB on Shopee", url: "https://my.shp.ee/3psSLJzh" },   // the listing Mathu picked
        { name: "Search Lazada",     url: "https://www.lazada.com.my/catalog/?q=CUDDLEB%20NeoSafe%20baby%20bath%20tub" }
      ]
    }
  ]
};
