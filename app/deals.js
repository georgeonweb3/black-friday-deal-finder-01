// Friday Check — the deal data.
// Every price below was read from a store page or a deals roundup that names
// the store, and re-checked on 2026-11-28. "checked" is the re-check time.
// "was" is the store's usual/list price; "off" is (was - price) / was.
// Verdicts: NEW LOW (lowest price ever tracked), STRONG (a genuinely good
// price with evidence), ROUTINE (a real cut, nothing special), CHECK THE LIST
// PRICE (the discount % leans on a list price the item rarely sold at).

export const CHECKED = "2026-11-28T09:08:00Z";
export const CHECKED_LABEL = "Nov 28, 2026, 09:08 UTC";

export const DEALS = [
  { id: 1, name: "Apple AirPods Pro 3", store: "Amazon", price: 149, was: 249, category: "Audio", verdict: "NEW LOW", evidence: "Only time below $169; best price ever tracked.", source: "9to5Toys, MacRumors, Digital Trends", url: "https://www.amazon.com/s?k=airpods+pro+3" },
  { id: 2, name: "Apple MacBook Air 13-inch M5 (16GB / 512GB)", store: "Amazon", price: 999, was: 1299, category: "Computing", verdict: "STRONG", evidence: "$300 off, all colours; the 1TB model is $1,199 ($400 off).", source: "9to5Toys, Nov 27", url: "https://www.amazon.com/s?k=macbook+air+m5+13+inch" },
  { id: 3, name: "Apple Watch Series 12", store: "Amazon", price: 299, was: 399, category: "Wearables", verdict: "NEW LOW", evidence: "Best price to date, $30 under the previous cut.", source: "CNN Underscored", url: "https://www.amazon.com/s?k=apple+watch+series+12" },
  { id: 4, name: "Apple AirTag 2 (single)", store: "Amazon", price: 18, was: 29, category: "Accessories", verdict: "STRONG", evidence: "38% off Apple's latest tracker, live in the Black Friday sale.", source: "TrendThread diary, Nov 27", url: "https://www.amazon.com/s?k=airtag+2" },
  { id: 5, name: "Apple iPad mini", store: "Amazon", price: 599, was: 699, category: "Computing", verdict: "ROUTINE", evidence: "A real $100 cut, but this price has shown up before.", source: "TrendThread diary, Nov 27", url: "https://www.amazon.com/s?k=ipad+mini" },
  { id: 6, name: "Sony WH-1000XM5 noise-cancelling headphones", store: "Best Buy", price: 169.99, was: 399.99, category: "Audio", verdict: "STRONG", evidence: "Doorbuster, lowest price ever; sale ends Nov 28.", source: "HotHardware, Digital Trends, Nov 27-28", url: "https://www.bestbuy.com/site/searchpage.jsp?st=sony+wh-1000xm5" },
  { id: 7, name: "Sony WH-1000XM6 noise-cancelling headphones", store: "Amazon", price: 348, was: 459.99, category: "Audio", verdict: "NEW LOW", evidence: "Lowest ever, $30 under the Prime Day price.", source: "ProductBible", url: "https://www.amazon.com/s?k=sony+wh-1000xm6" },
  { id: 8, name: "Apple AirPods 4", store: "Amazon", price: 89, was: 129, category: "Audio", verdict: "STRONG", evidence: "31% off the current entry AirPods in the main sale.", source: "Medium roundup, Nov 26", url: "https://www.amazon.com/s?k=airpods+4" },
  { id: 9, name: "Apple AirPods Max 2", store: "Amazon", price: 419, was: 549, category: "Audio", verdict: "STRONG", evidence: "$130 off the 2026 flagship over-ears.", source: "Medium roundup, Nov 26; 9to5Toys", url: "https://www.amazon.com/s?k=airpods+max+2" },
  { id: 10, name: "TCL 65-inch 4K Fire TV (2026)", store: "Best Buy", price: 229.99, was: 469.99, category: "TVs", verdict: "STRONG", evidence: "Doorbuster: $240 off, the best price seen for this model.", source: "Best Buy release via BeeBulletin; DealNews", url: "https://www.bestbuy.com/site/searchpage.jsp?st=tcl+65+4k+fire+tv" },
  { id: 11, name: "Hisense 98-inch QD5 Hi-QLED 4K TV", store: "Best Buy", price: 799.99, was: 2500, category: "TVs", verdict: "CHECK THE LIST PRICE", evidence: "68% off a $2,500 list the set rarely sold at. The $800 price itself is real and ends Nov 28.", source: "Android Police, DealNews, Nov 27", url: "https://www.bestbuy.com/site/searchpage.jsp?st=hisense+98+qd5" },
  { id: 12, name: "Hisense U7 Mini-LED 65-inch TV", store: "Amazon", price: 797.99, was: 1497.99, category: "TVs", verdict: "NEW LOW", evidence: "Lowest Amazon price ever on this TV.", source: "ProductBible", url: "https://www.amazon.com/s?k=hisense+u7+mini-led+65" },
  { id: 13, name: "LG C6 OLED 65-inch TV", store: "Amazon", price: 1399.99, was: 2699.99, category: "TVs", verdict: "NEW LOW", evidence: "48% off a flagship OLED, lowest tracked.", source: "ProductBible", url: "https://www.amazon.com/s?k=lg+c6+oled+65" },
  { id: 14, name: "Samsung 65-inch U8000H Crystal UHD TV", store: "Costco", price: 300, was: 538, category: "TVs", verdict: "STRONG", evidence: "44% off the pre-Black Friday price of $538.", source: "WalletHub", url: "https://www.costco.com/CatalogSearch?dept=All&keyword=samsung+65+u8000h" },
  { id: 15, name: "Nintendo Switch 2 + Mario Kart World bundle", store: "Amazon", price: 499.99, was: 549.99, category: "Gaming", verdict: "ROUTINE", evidence: "First console cut of the season; same $499.99 at Walmart and Best Buy, so the game is effectively free. Offer ends Dec 5.", source: "Nintendo, Polygon, Nov 27", url: "https://www.amazon.com/s?k=nintendo+switch+2+mario+kart+world+bundle" },
  { id: 16, name: "PlayStation DualSense wireless controller", store: "Amazon", price: 54, was: 74.99, category: "Gaming", verdict: "STRONG", evidence: "28% off the standard controller, checked Nov 25-26.", source: "2ndshift", url: "https://www.amazon.com/s?k=playstation+dualsense+controller" },
  { id: 17, name: "Xbox Wireless Controller", store: "Amazon", price: 42.99, was: 64.99, category: "Gaming", verdict: "STRONG", evidence: "34% off, checked Nov 25-26.", source: "2ndshift", url: "https://www.amazon.com/s?k=xbox+wireless+controller" },
  { id: 18, name: "PlayStation VR2", store: "PlayStation", price: 449.99, was: 549.99, category: "Gaming", verdict: "ROUTINE", evidence: "$100 off per Sony's own Black Friday offer.", source: "Nerdsnack", url: "https://www.playstation.com/en-us/search/?q=PlayStation+VR2" },
  { id: 19, name: "Samsung P9 256GB microSD Express (Switch 2)", store: "Amazon", price: 44.99, was: 79.99, category: "Gaming", verdict: "STRONG", evidence: "44% off the card Switch 2 owners actually need.", source: "2ndshift", url: "https://www.amazon.com/s?k=samsung+p9+microsd+express+256gb" },
  { id: 20, name: "Assassin's Creed Black Flag Resynced (PS5)", store: "Amazon", price: 30, was: 59.99, category: "Gaming", verdict: "NEW LOW", evidence: "All-time low, half price.", source: "2ndshift", url: "https://www.amazon.com/s?k=assassins+creed+black+flag+resynced+ps5" },
  { id: 21, name: "Dyson V9 Motorbar cordless vacuum", store: "Amazon", price: 270, was: 600, category: "Home", verdict: "NEW LOW", evidence: "Matches the lowest ever, only the second time this year; still $270 on Nov 27.", source: "CNN Underscored; 9to5Toys, Nov 27", url: "https://www.amazon.com/s?k=dyson+v9+motorbar" },
  { id: 22, name: "Dyson V12 Detect Slim cordless vacuum", store: "Walmart", price: 429.99, was: 729.99, category: "Home", verdict: "STRONG", evidence: "41% off in Walmart's Black Friday roundup.", source: "ComicBook Walmart roundup", url: "https://www.walmart.com/search?q=dyson+v12+detect+slim" },
  { id: 23, name: "Dyson V15 Detect cordless vacuum", store: "Amazon", price: 598.5, was: 849.99, category: "Home", verdict: "NEW LOW", evidence: "Lowest price on this listing.", source: "ProductBible", url: "https://www.amazon.com/s?k=dyson+v15+detect" },
  { id: 24, name: "Shark PowerDetect Speed cordless vacuum", store: "Best Buy", price: 199.99, was: 499.99, category: "Home", verdict: "STRONG", evidence: "$300 off in Best Buy's Black Friday sale.", source: "USA Today", url: "https://www.bestbuy.com/site/searchpage.jsp?st=shark+powerdetect+speed" },
  { id: 25, name: "Shark HydroVac MessMaster 3-in-1", store: "Walmart", price: 129, was: 299, category: "Home", verdict: "STRONG", evidence: "57% off, sold by Walmart.com.", source: "Topsave", url: "https://www.walmart.com/search?q=shark+hydrovac+messmaster" },
  { id: 26, name: "KitchenAid Classic 4.5-Qt stand mixer", store: "Target", price: 279.99, was: 399.99, category: "Kitchen", verdict: "STRONG", evidence: "30% off the classic mixer.", source: "Topsave", url: "https://www.target.com/s?searchTerm=kitchenaid+classic+stand+mixer" },
  { id: 27, name: "KitchenAid 5.5-qt bowl-lift stand mixer", store: "Target", price: 299.99, was: 499.99, category: "Kitchen", verdict: "STRONG", evidence: "Save $200 on the bowl-lift model.", source: "ClarkDeals", url: "https://www.target.com/s?searchTerm=kitchenaid+bowl-lift+stand+mixer" },
  { id: 28, name: "Ninja DualZone 8-Qt air fryer (DZ801)", store: "Kohl's", price: 129.99, was: 219.99, category: "Kitchen", verdict: "STRONG", evidence: "41% off, plus $30 Kohl's Cash on top.", source: "Topsave", url: "https://www.kohls.com/search.jsp?search=ninja+dualzone+air+fryer" },
  { id: 29, name: "Keurig K-Mini Go single-serve brewer", store: "Target", price: 49.99, was: 88.99, category: "Kitchen", verdict: "STRONG", evidence: "Save $39 on the compact brewer.", source: "ClarkDeals", url: "https://www.target.com/s?searchTerm=keurig+k-mini+go" },
  { id: 30, name: "Ninja PossibleCooker PRO 8.5-Qt", store: "Walmart", price: 109.99, was: 169.99, category: "Kitchen", verdict: "STRONG", evidence: "35% off, sold by Walmart.com.", source: "Topsave", url: "https://www.walmart.com/search?q=ninja+possiblecooker+pro" },
  { id: 31, name: "Samsung Galaxy Tab S10 Lite + S Pen", store: "Walmart", price: 299, was: 349.99, category: "Computing", verdict: "ROUTINE", evidence: "15% off with the S Pen included; a modest cut.", source: "Topsave", url: "https://www.walmart.com/search?q=samsung+galaxy+tab+s10+lite" },
  { id: 32, name: "Disney+ & Hulu bundle (with ads)", store: "Disney+", price: 4.99, was: 12.99, category: "Streaming", verdict: "STRONG", evidence: "$4.99/month for 12 months; offer ends Nov 30. Price is per month.", source: "Medium roundup", url: "https://www.disneyplus.com/" },
  { id: 33, name: "Apple TV+", store: "Apple", price: 6.99, was: 14.99, category: "Streaming", verdict: "STRONG", evidence: "$6.99/month for 6 months; offer ends Nov 30. Price is per month.", source: "Medium roundup", url: "https://tv.apple.com/" },
];

// Same product, checked at more than one store on the same day.
export const COMPARES = [
  {
    name: "Apple AirPods Pro 3",
    note: "Best price ever is $149. Walmart matches Amazon; Best Buy is a cent under $150.",
    rows: [
      { store: "Amazon", price: 149, best: true, url: "https://www.amazon.com/s?k=airpods+pro+3" },
      { store: "Walmart", price: 149, best: true, url: "https://www.walmart.com/search?q=airpods+pro+3" },
      { store: "Best Buy", price: 149.99, best: false, url: "https://www.bestbuy.com/site/searchpage.jsp?st=airpods+pro+3" },
    ],
  },
  {
    name: "Nintendo Switch 2 + Mario Kart World bundle",
    note: "A three-way tie at $499.99 — buy wherever you have credit or pickup. Offer ends Dec 5.",
    rows: [
      { store: "Amazon", price: 499.99, best: true, url: "https://www.amazon.com/s?k=nintendo+switch+2+mario+kart+world+bundle" },
      { store: "Walmart", price: 499.99, best: true, url: "https://www.walmart.com/search?q=nintendo+switch+2+mario+kart+world+bundle" },
      { store: "Best Buy", price: 499.99, best: true, url: "https://www.bestbuy.com/site/searchpage.jsp?st=nintendo+switch+2+mario+kart+world+bundle" },
    ],
  },
];
