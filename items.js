/* ==========================================================================
   BABY REGISTRY — the only file you need to edit.

   • To mark something as bought: change  taken: false  to  taken: true
   • To tag a favourite:          change  mostWanted: false  to  true
   • To show how many you'd like: fill in  want: "about 6"
   • To change a shop link:       edit the url inside shops: [...]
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
      Mathu: ""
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
      approx: 1699, mostWanted: false, taken: false,
      note: "1st choice: Oat (pictured). 2nd choice: Almond. 3rd choice: Moon Grey.",
      shops: [
        { name: "Babydash",       url: "https://www.babydash.com.my/catalogsearch/result/?q=next2me+forever" },
        { name: "The Baby Store", url: "https://thebabystore.com.my/product/chicco-next2me-forever-the-ultimate-3-in-1-sleep-time-solution/" },
        { name: "Search Shopee",  url: "https://shopee.com.my/search?keyword=Chicco%20Next2Me%20Forever" }
      ]
    },
    {
      id: "monitor", kind: "Video monitor", name: "eufy Baby Monitor E21",
      approx: 999, mostWanted: false, taken: false,
      note: "",
      shops: [
        { name: "Babydash",      url: "https://www.babydash.com.my/brand/eufy.html" },
        { name: "Search Shopee", url: "https://shopee.com.my/search?keyword=eufy%20baby%20monitor%20E21" },
        { name: "Search Lazada", url: "https://www.lazada.com.my/catalog/?q=eufy%20baby%20monitor%20E21" }
      ]
    },
    {
      id: "highchair", kind: "High chair", name: "Abiie Beyond Y High Chair (Natural + Olive)",
      approx: 999, mostWanted: false, taken: false,
      note: "",
      shops: [
        { name: "Babydash",      url: "https://www.babydash.com.my/abiie-beyond-y-high-chair-natural-olive.html" },
        { name: "Search Shopee", url: "https://shopee.com.my/search?keyword=Abiie%20Beyond%20Y%20high%20chair" },
        { name: "Search Lazada", url: "https://www.lazada.com.my/catalog/?q=Abiie%20Beyond%20Y%20high%20chair" }
      ]
    },
    {
      id: "playmat", kind: "Play mat", name: "MyLo LUXE Foldable Play Mat (Grey / Beige)",
      approx: 540, mostWanted: false, taken: false,
      note: "200 x 140 cm size",
      shops: [
        { name: "Babydash",      url: "https://www.babydash.com.my/brand/mylo.html" },
        { name: "Search Shopee", url: "https://shopee.com.my/search?keyword=MyLo%20LUXE%20foldable%20play%20mat" },
        { name: "Search Lazada", url: "https://www.lazada.com.my/catalog/?q=MyLo%20LUXE%20foldable%20play%20mat" }
      ]
    },
    {
      id: "babybjorn", kind: "Bouncer", name: "BabyBjörn Bouncer Balance Soft (Silver/White, Mesh)",
      approx: 950, mostWanted: false, taken: false,
      note: "Mesh fabric, please",
      shops: [
        { name: "Babydash",      url: "https://www.babydash.com.my/catalogsearch/result/?q=babybjorn+bouncer" },
        { name: "Search Shopee", url: "https://shopee.com.my/search?keyword=BabyBjorn%20Bouncer%20Balance%20Soft%20mesh%20silver%20white" },
        { name: "Search Lazada", url: "https://www.lazada.com.my/catalog/?q=BabyBjorn%20Bouncer%20Balance%20Soft%20mesh%20silver%20white" }
      ]
    },
    {
      id: "pail", kind: "Diaper pail", name: "Ubbi Steel Diaper Pail (Chrome)",
      approx: 339, mostWanted: false, taken: false,
      note: "",
      shops: [
        { name: "Babydash",      url: "https://www.babydash.com.my/brand/ubbi.html" },
        { name: "Search Shopee", url: "https://shopee.com.my/search?keyword=Ubbi%20steel%20diaper%20pail" },
        { name: "Search Lazada", url: "https://www.lazada.com.my/catalog/?q=Ubbi%20steel%20diaper%20pail" }
      ]
    },
    {
      id: "pillow", kind: "Nursing pillow", name: "My Brest Friend Nursing Pillow (Original, Horizon)",
      approx: 239, mostWanted: false, taken: false,
      note: "1st choice: Horizon (blue, pictured). 2nd choice: Flowing Fans (grey).",
      shops: [
        { name: "Babydash",      url: "https://www.babydash.com.my/brand/my-brest-friend.html" },
        { name: "Babyland SS2",  url: "https://babylandss2.com/products/my-brest-friend-nursing-pillow-original-horizon" },
        { name: "Search Shopee", url: "https://shopee.com.my/search?keyword=My%20Brest%20Friend%20nursing%20pillow%20original" }
      ]
    },
    {
      id: "nightlight", kind: "Night light", name: "bbluv Stär Music Box and Night Light",
      approx: 119, mostWanted: false, taken: false,
      note: "",
      shops: [
        { name: "Babydash",      url: "https://www.babydash.com.my/bbluv-star-portable-music-box-and-night-light.html" },
        { name: "Search Shopee", url: "https://shopee.com.my/search?keyword=bbluv%20Star%20night%20light%20music%20box" },
        { name: "Search Lazada", url: "https://www.lazada.com.my/catalog/?q=bbluv%20Star%20night%20light" }
      ]
    },
    {
      id: "changingmat", kind: "Changing mat", name: "Mamas & Papas Changing Mat Essential (Jungle Alphabet)",
      approx: 109, mostWanted: false, taken: false,
      note: "1st choice: Jungle Alphabet (pictured). 2nd choice: Safari Adventure. 3rd choice: Seal Friends.",
      shops: [
        { name: "Mothercare",    url: "https://www.mothercare.com.my/products/mamas-papas-changing-mat-essential" },
        { name: "Search Shopee", url: "https://shopee.com.my/search?keyword=Mamas%20%26%20Papas%20changing%20mat" },
        { name: "Search Lazada", url: "https://www.lazada.com.my/catalog/?q=Mamas%20%26%20Papas%20changing%20mat" }
      ]
    },
    {
      id: "tub", kind: "Bath tub", name: "CUDDLEB NeoSafe Foldable Bath Tub with Stand (Oat)",
      approx: 67, mostWanted: false, taken: false,
      note: "Colour: Oat. On Shopee, choose the variation “OATTM StabilityStand”.",
      shops: [
        { name: "Shopee",        url: "https://my.shp.ee/3psSLJzh" },
        { name: "Search Lazada", url: "https://www.lazada.com.my/catalog/?q=CUDDLEB%20NeoSafe%20baby%20bath%20tub" }
      ]
    }
  ]
};
