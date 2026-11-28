// deals.js: every deal the site lists, found and checked on Nov 28 2026 (UTC).
// via 'store': the sale price and the was/list price were read on the store's own product page at `checked`.
// via 'roundup': the price was read from the cited deals source (src), which names the store, at `checked`.
// wasKind says where the usual price comes from; srcWas is a second source's usual price, when one exists.
// claim repeats, word for word, a source's lowest-price report: we hold no price history of our own.
const W = 'https://www.walmart.com/ip/';
const A = 'https://www.amazon.com/dp/';
const TG = '2026-11-28T06:22:00Z';
const wm = (o) => ({ store: 'walmart', via: 'store', src: 'wm', wasKind: 'store-was', cond: 'New', ...o });
const tg = (o) => ({ via: 'roundup', src: 'tg', wasKind: 'source-was', checked: TG, ...o });

export const DEALS = [
  // ── Audio & Headphones
  wm({ name: 'Apple AirPods Pro 3', brand: 'Apple', cat: 'audio', kind: 'earbuds', url: W + 'AirPods-Pro-3/17835006350', now: 149, was: 249, src: 'tg', srcWas: 249, claim: 'the lowest price yet', checked: '2026-11-28T06:34:40Z', rating: 4.4, reviews: 22000, ribbon: 'Doorbuster', alt: [{ store: 'amazon', now: 149, url: A + 'B0FQFB8FMG', via: 'roundup' }] }),
  wm({ name: 'Beats Studio Pro Wireless Headphones, White & Black', brand: 'Beats', cat: 'audio', kind: 'headphones', url: W + 'Beats-Studio-Pro-Wireless-Headphones-White-Black/20630967817', now: 99, was: 299, src: 'tg', srcWas: 299, claim: "they've hit an all-time low price", checked: '2026-11-28T06:34:42Z', rating: 4.5, reviews: 10317, ribbon: 'Hot' }),
  wm({ name: 'Beats 360 Over-Ear Headphones, Black Knit Cushions', brand: 'Beats', cat: 'audio', kind: 'headphones', url: W + 'Beats-360-Over-Ear-Headphones-Black-with-Black-Performance-Knit-Cushions/20763163994', now: 249.95, was: 349, src: 'tg', srcWas: 349, checked: '2026-11-28T06:25:16Z' }),
  wm({ name: 'Beats Solo Buds Bluetooth In-Ear Earbuds, Ivory', brand: 'Beats', cat: 'audio', kind: 'earbuds', url: W + 'Beats-by-Dr-Dre-Solo-Buds-Bluetooth-In-Ear-Earbuds-Ivory/17207813225', now: 34, was: 79.99, checked: '2026-11-28T06:34:44Z', rating: 4.2, reviews: 17577 }),
  wm({ name: 'JLab Go Air Pop True Wireless Earbuds with Charging Case', brand: 'JLab', cat: 'audio', kind: 'earbuds', url: W + 'JLab-Go-Air-Pop-True-Wireless-Earbuds-w-Charging-Case-Black/631193073', now: 9.88, was: 26.99, checked: '2026-11-28T06:35:01Z', rating: 4.5, reviews: 45836 }),
  wm({ name: 'JBL Vibe Flex 2 True Wireless Earbuds, Black', brand: 'JBL', cat: 'audio', kind: 'earbuds', url: W + 'JBL-Vibe-Flex-2-True-Wireless-Earbuds-Black/13886370746', now: 19.94, was: 67.26, checked: '2026-11-28T06:35:05Z', rating: 4.2, reviews: 3417 }),
  wm({ name: 'onn. 20" Bluetooth 2.1 Channel Soundbar with LED Lighting', brand: 'onn.', cat: 'audio', kind: 'soundbar', url: W + 'onn-20-in-Bluetooth-2-1-Channel-Soundbar-with-Multi-Color-LED-Lighting-Black/226407466', now: 19.94, was: 39.88, checked: '2026-11-28T06:35:33Z', rating: 4.4, reviews: 9590 }),
  wm({ name: 'Roku Streambar SE 2-in-1 TV Soundbar with Built-in Streaming', brand: 'Roku', cat: 'audio', kind: 'soundbar', url: W + 'Roku-Streambar-SE-2-in-1-TV-Soundbar-with-Built-in-Streaming-Premium-Speakers-Speech-Clarity/5347546677', now: 89, was: 149, checked: '2026-11-28T06:35:49Z', rating: 4.5, reviews: 2038 }),
  tg({ name: 'Sony WH-CH520 Wireless On-Ear Headphones', brand: 'Sony', cat: 'audio', kind: 'headphones', store: 'amazon', url: A + 'B0BSGQL41X', now: 28, was: 69 }),
  tg({ name: 'Sony WH-1000XM6 Noise Cancelling Headphones', brand: 'Sony', cat: 'audio', kind: 'headphones', store: 'amazon', url: A + 'B0G6J3SV7P', now: 348, was: 459 }),
  tg({ name: 'Bose QuietComfort Noise Cancelling Headphones', brand: 'Bose', cat: 'audio', kind: 'headphones', store: 'amazon', url: A + 'B0FLYG9C4N', now: 169, was: 359, ribbon: 'Hot' }),
  tg({ name: 'Bose Ultra Open Earbuds', brand: 'Bose', cat: 'audio', kind: 'earbuds', store: 'amazon', url: A + 'B0D6RSCT69', now: 239, was: 289 }),
  tg({ name: 'Apple AirPods Max 2', brand: 'Apple', cat: 'audio', kind: 'headphones', store: 'amazon', url: A + 'B0GSS72GZJ', now: 419, was: 549 }),
  tg({ name: 'CMF by Nothing Buds 2a Noise Cancelling Earbuds', brand: 'CMF', cat: 'audio', kind: 'earbuds', store: 'amazon', url: A + 'B0F2LT3Y45', now: 19, was: 29 }),
  tg({ name: 'Tribit PocketGo Bluetooth Speaker', brand: 'Tribit', cat: 'audio', kind: 'speaker', store: 'amazon', url: A + 'B0FQJR6RTS', now: 20, was: 29 }),
  tg({ name: 'Sonos Move 2 Portable Speaker', brand: 'Sonos', cat: 'audio', kind: 'speaker', store: 'amazon', url: A + 'B0CGGYYK2D', now: 399, was: 499 }),
  tg({ name: 'Hisense AX3120Q 3.1.2-Ch Soundbar with Wireless Subwoofer', brand: 'Hisense', cat: 'audio', kind: 'soundbar', store: 'amazon', url: A + 'B0FKCK5C8P', now: 199, was: 279 }),
  tg({ name: 'Apple EarPods (Lightning Connector)', brand: 'Apple', cat: 'audio', kind: 'earbuds', store: 'amazon', url: A + 'B0D7FVQ1ZB', now: 15, was: 19 }),

  // ── TVs & Displays
  tg({ name: 'TCL 65" QM64L QD-Mini LED 4K TV', brand: 'TCL', cat: 'tv', kind: 'tv', store: 'amazon', url: A + 'B0GP9YQ4TS', now: 499, was: 649, claim: 'This is its lowest price ever!', ribbon: 'Best budget TV' }),
  tg({ name: 'LG 48" B6 Series 4K OLED TV (2026)', brand: 'LG', cat: 'tv', kind: 'tv', store: 'bestbuy', url: 'https://www.bestbuy.com/product/lg-48-class-b6-series-oled-ai-4k-smart-webos-tv-2026/JJ8VPZZCTJ', now: 599, was: 1199, ribbon: 'Half price' }),
  tg({ name: 'LG 55" C6 OLED evo 4K TV (2026)', brand: 'LG', cat: 'tv', kind: 'tv', store: 'bestbuy', url: 'https://www.bestbuy.com/product/lg-55-class-c6-oled-evo-ai-4k-smart-webos-tv-with-perfect-black-perfect-color-and-brightness-booster-2026/JJ8VPZKKP3', now: 999, was: 1999 }),
  tg({ name: 'Hisense 65" M7 Mini-LED Hi-QLED 4K Roku TV (65M7SR)', brand: 'Hisense', cat: 'tv', kind: 'tv', store: 'bestbuy', url: 'https://www.bestbuy.com/product/hisense-65-class-m7-miniled-series-hi-qled-4k-uhd-smart-roku-tv-2026/J3Z9Z424S3/sku/6686980', now: 399, was: 699 }),
  tg({ name: 'Roku 65" Pro Series 4K OLED TV', brand: 'Roku', cat: 'tv', kind: 'tv', store: 'amazon', url: A + 'B0GVW1GGPN', now: 799, was: 1199 }),
  tg({ name: 'Amazon 65" Ember Artline 4K QLED TV', brand: 'Amazon', cat: 'tv', kind: 'tv', store: 'amazon', url: A + 'B0G4ZSQTSY', now: 699, was: 1099 }),
  tg({ name: 'Sony 65" Bravia 6 OLED 4K TV (K-65A60)', brand: 'Sony', cat: 'tv', kind: 'tv', store: 'amazon', url: A + 'B0HB8PKJG4', now: 1198, was: 1999 }),
  tg({ name: 'TCL 75" QM8L SQD Mini-LED 4K TV', brand: 'TCL', cat: 'tv', kind: 'tv', store: 'amazon', url: A + 'B0GPSFR1Q4', now: 1397, was: 2999, ribbon: 'Premium' }),
  wm({ name: 'Hisense 65" H5R1 Series 4K UHD HDR Smart Roku TV (2026)', brand: 'Hisense', cat: 'tv', kind: 'tv', url: W + 'Hisense-65-Class-H5R1-Series-4K-UHD-HDR-Smart-Roku-TV-65H5R1-2026-Model-Full-Array-LED-Dolby-Vision-AI-4K-Upscaler-Game-Mode-Plus-DTS-Virtual-X-Noise/20206324665', now: 228, was: 398, checked: '2026-11-28T06:35:56Z', rating: 4.4, reviews: 3006 }),
  wm({ name: 'Samsung 65" U8000H Crystal UHD 4K Smart TV (2026)', brand: 'Samsung', cat: 'tv', kind: 'tv', url: W + 'Samsung-65-Class-U8000H-Series-Crystal-UHD-4K-UHD-Samsung-Vision-AI-Companion-Smart-Tizen-TV-2026-UN65U8000HFXZA/18200354479', now: 298, was: 378, checked: '2026-11-28T06:36:01Z', rating: 4.4, reviews: 9997 }),
  wm({ name: 'Samsung 55" M70HB Mini LED 4K Smart TV (2026)', brand: 'Samsung', cat: 'tv', kind: 'tv', url: W + 'Samsung-55-Class-M70HB-Series-Mini-LED-4K-UHD-Samsung-Vision-AI-Companion-Smart-Tizen-TV-2026-UN55M70HBFXZA/18200554428', now: 298, was: 349.99, checked: '2026-11-28T06:36:23Z', rating: 4.4, reviews: 5896 }),
  wm({ name: 'TCL 55" 4K UHD HDR Smart Roku TV (55S41CR)', brand: 'TCL', cat: 'tv', kind: 'tv', url: W + 'TCL-55-4K-UHD-HDR-Smart-Roku-TV-New-Limited-Edition-55S41CR/20258610909', now: 168, was: 198, checked: '2026-11-28T06:36:09Z', rating: 4.5, reviews: 10579 }),
  tg({ name: 'LG 34" UltraGear Curved OLED Gaming Monitor (34GS95QE)', brand: 'LG', cat: 'tv', kind: 'monitor', store: 'lg', url: 'https://www.lg.com/us/monitors/lg-34gs95qe-b-gaming-monitor', now: 699, was: 1299 }),
  wm({ name: 'Samsung 27" Essential G3 FHD 144Hz Curved Monitor', brand: 'Samsung', cat: 'tv', kind: 'monitor', url: W + 'Samsung-27-Essential-G3-G35H-FHD-144Hz-Curved-Monitor/20527560478', now: 98, was: 119, checked: '2026-11-28T06:32:38Z', rating: 4.5, reviews: 84 }),

  // ── Gaming
  wm({ name: 'Nintendo Switch 2 + Mario Kart World Bundle', brand: 'Nintendo', cat: 'gaming', kind: 'handheld', url: W + 'Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029', now: 499, was: 549.99, src: 'tg', srcWas: 549, checked: '2026-11-28T06:31:41Z', rating: 4.6, reviews: 661, alt: [{ store: 'amazon', now: 499, url: A + 'B0HGHB3V16', via: 'roundup' }] }),
  wm({ name: 'Xbox Wireless Controller, Carbon Black', brand: 'Xbox', cat: 'gaming', kind: 'controller', url: W + 'XBOX-Wireless-Controller-Carbon-Black-for-XBOX-Series-X-S-XBOX-One-PCs-TVs-mobile-and-more/15060559533', now: 49, was: 64, checked: '2026-11-28T06:31:20Z', rating: 4.6, reviews: 29195 }),
  tg({ name: 'PlayStation 5 DualSense Wireless Controller', brand: 'PlayStation', cat: 'gaming', kind: 'controller', store: 'amazon', url: A + 'B0FY6Y9WZT', now: 54, was: 74 }),
  wm({ name: 'HyperX Cloud III Wired Gaming Headset', brand: 'HyperX', cat: 'gaming', kind: 'headset', url: W + 'HyperX-Cloud-III-Wired-Gaming-Headset-PC-PS5-Xbox-Series-X-S-Angled-53mm-Drivers-DTS-Spatial-Audio-Memory-Foam-Durable-Frame-Ultra-Clear-10mm-Mic-USB/1782810299', now: 57.99, was: 99.99, checked: '2026-11-28T06:32:17Z', rating: 4.4, reviews: 1372 }),
  tg({ name: 'Turtle Beach Airlite Fit Wired Gaming Headset', brand: 'Turtle Beach', cat: 'gaming', kind: 'headset', store: 'amazon', url: A + 'B0F1R2437T', now: 14, was: 27 }),
  wm({ name: 'Razer Huntsman Mini 60% Optical Gaming Keyboard', brand: 'Razer', cat: 'gaming', kind: 'keyboard', url: W + 'Razer-Huntsman-Mini-Special-Edition-60-Form-Factor-Linear-Optical-PC-Gaming-Keyboard-Black-White/778856955', now: 69, was: 119, checked: '2026-11-28T06:33:00Z', rating: 4.6, reviews: 683 }),
  wm({ name: 'Samsung 34" Odyssey G5 WQHD 180Hz Curved Gaming Monitor', brand: 'Samsung', cat: 'gaming', kind: 'monitor', url: W + 'Samsung-34-Odyssey-G55H-WQHD-180Hz-1ms-Curved-Gaming-Monitor-LS34HG554ENXZA/20309319436', now: 179, was: 279, checked: '2026-11-28T06:32:23Z', rating: 4.5, reviews: 31 }),
  wm({ name: 'Sonic X Shadow Generations (Nintendo Switch 2)', brand: 'SEGA', cat: 'gaming', kind: 'game', url: W + 'Sonic-X-Shadow-Generations-Nintendo-Switch-2/16236511519', now: 15, was: 24.88, checked: '2026-11-28T06:29:32Z', rating: 4.6, reviews: 335, alt: [{ store: 'amazon', now: 19, url: A + 'B0F663CWT8', via: 'roundup' }] }),
  wm({ name: 'Sonic Frontiers Definitive Edition (Nintendo Switch 2)', brand: 'SEGA', cat: 'gaming', kind: 'game', url: W + 'Sonic-Frontiers-Definitive-Edition-Nintendo-Switch-2/20214621642', now: 15, was: 49.99, checked: '2026-11-28T06:29:27Z', rating: 4.8, reviews: 28 }),
  wm({ name: 'Hogwarts Legacy (Nintendo Switch 2)', brand: 'WB Games', cat: 'gaming', kind: 'game', url: W + 'Hogwarts-Legacy-NS2/16414053406', now: 30, was: 47.49, checked: '2026-11-28T06:29:44Z', rating: 4.5, reviews: 255 }),
  tg({ name: 'Horizon Forbidden West (PS5)', brand: 'PlayStation', cat: 'gaming', kind: 'game', store: 'amazon', url: A + 'B09RDRYF8L', now: 28, was: 41 }),
  tg({ name: 'The Last of Us Part I (PS5)', brand: 'PlayStation', cat: 'gaming', kind: 'game', store: 'amazon', url: A + 'B0B3QWRQL8', now: 28, was: 69 }),

  // ── Computers & Laptops
  wm({ name: 'Dell XPS 13 (2026) 13.4" 2.5K Touch Laptop', brand: 'Dell', store: 'dell', src: 'tg', cat: 'computers', kind: 'laptop', url: 'https://www.dell.com/en-us/shop/cty/spd/xps13dx13260', now: 549.99, was: 749, wasKind: 'source-was', cond: '', checked: '2026-11-28T06:43:08Z', cm: true, note: 'Sale price read on dell.com; usual price from Tom\'s Guide.' }),
  tg({ name: 'Apple 13" MacBook Air (M5)', brand: 'Apple', cat: 'computers', kind: 'laptop', store: 'amazon', url: A + 'B0GR19X8DC', now: 1049, was: 1299 }),
  tg({ name: 'LG gram Book 15 2K Touch Laptop, Core Ultra 5, 16GB/512GB', brand: 'LG', cat: 'computers', kind: 'laptop', store: 'bestbuy', url: 'https://www.bestbuy.com/product/lg-gram-book-15-2k-touchscreen-laptop-intel-core-ultra-5-processor-115u-16gb-ram-512gb-ssd-black/JJ8VPZZFYL/sku/6680726', now: 599, was: 999 }),
  tg({ name: 'MSI Vector 16 HX AI Gaming Laptop (RTX 5070 Ti)', brand: 'MSI', cat: 'computers', kind: 'laptop', store: 'newegg', url: 'https://www.newegg.com/msi-16-0-geforce-rtx-5070-ti-laptop-gpu-fhd-16gb-memory-512-gb-nvme-ssd-512gb-hdd/p/2WC-000C-0JJ10', now: 1599, was: 1999, ribbon: 'Top pick' }),
  tg({ name: 'Acer Aspire Go 15 Laptop', brand: 'Acer', cat: 'computers', kind: 'laptop', store: 'amazon', url: A + 'B0GTFH1DNL', now: 299, was: 390 }),
  wm({ name: 'Acer Aspire Lite 15 Laptop, Ryzen 5, 8GB/512GB SSD', brand: 'Acer', cat: 'computers', kind: 'laptop', url: W + 'Acer-Aspire-Lite-15-Laptop-15-6-IPS-Full-HD-AMD-Ryzen-5-3500U-Processor-AMD-Radeon-Vega-8-Mobile-Graphics-8GB-DDR4-512GB-SSD-Gray-AL15-410P-R5NR-3-Mo/20433867427', now: 349, was: 549, checked: '2026-11-28T06:33:18Z', rating: 4.5, reviews: 15 }),
  wm({ name: 'ASUS Chromebook CM15 15.6" FHD, 4GB/64GB', brand: 'ASUS', cat: 'computers', kind: 'laptop', url: W + 'ASUS-Chromebook-CM15-Laptop-15-6-FHD-Display-MediaTek-Kompanio-540-Processor-64GB-Storage-4GB-RAM-ChromeOS-Pure-Grey-CM1505CM4A-WS44G/20242407400', now: 159, was: 249, checked: '2026-11-28T06:33:22Z', rating: 4.7, reviews: 27 }),
  wm({ name: 'ASUS Chromebook CX15 15.6" FHD, Intel N50, 128GB', brand: 'ASUS', cat: 'computers', kind: 'laptop', url: W + 'ASUS-Chromebook-CX15-Laptop-15-6-FHD-NanoEdge-Display-Intel-N50-Processor-128GB-Storage-4GB-RAM-ChromeOS-Forging-Blue/18184622196', now: 197, was: 219, checked: '2026-11-28T06:33:29Z', rating: 4.3, reviews: 2671 }),
  wm({ name: 'Apple iPad 11-inch (A16, Wi-Fi, 128GB)', brand: 'Apple', cat: 'computers', kind: 'tablet', url: W + 'Apple-iPad-11-inch-A16-Wi-Fi-128GB-Silver/15483805722', now: 379, was: 449, src: 'tg', srcWas: 449, checked: '2026-11-28T06:36:48Z', rating: 4.4, reviews: 49034, alt: [{ store: 'amazon', now: 379, url: A + 'B0DZ75TN5F', via: 'roundup' }] }),
  wm({ name: 'Apple iPad Air 11-inch (M4, Wi-Fi, 128GB)', brand: 'Apple', cat: 'computers', kind: 'tablet', url: W + '2026-11-inch-iPad-Air-M4-Built-for-Apple-Intelligence-Wi-Fi-128GB-Blue/19616916251', now: 649, was: 749, src: 'tg', srcWas: 749, checked: '2026-11-28T06:36:56Z', rating: 4.4, reviews: 1112, alt: [{ store: 'amazon', now: 649, url: A + 'B0GQVBJT4J', via: 'roundup' }] }),
  tg({ name: 'Apple iPad mini (A17 Pro, 128GB)', brand: 'Apple', cat: 'computers', kind: 'tablet', store: 'amazon', url: A + 'B0DK3YLRM8', now: 499, was: 599 }),
  tg({ name: 'Apple iPad Pro 11" (M5, 256GB)', brand: 'Apple', cat: 'computers', kind: 'tablet', store: 'amazon', url: A + 'B0FWCXJVHN', now: 1099, was: 1199 }),
  tg({ name: 'Samsung Galaxy Tab A11+', brand: 'Samsung', cat: 'computers', kind: 'tablet', store: 'amazon', url: A + 'B0FVXMHHRP', now: 199, was: 299 }),

  // ── Smartphones
  wm({ name: 'Samsung Galaxy S26 Ultra 256GB, Unlocked, Cobalt Violet', brand: 'Samsung', cat: 'phones', kind: 'phone', url: W + 'Samsung-Galaxy-S26-Ultra-256GB-Smartphone-Unlocked-Cobalt-Violet/19209163478', now: 1000, was: 1142.46, checked: '2026-11-28T06:34:31Z', rating: 4.8, reviews: 22304, ribbon: 'Flagship' }),
  wm({ name: 'Samsung Galaxy A27 5G 128GB (Straight Talk prepaid)', brand: 'Samsung', cat: 'phones', kind: 'phone', url: W + 'Straight-Talk-Samsung-Galaxy-A27-5G-128GB-Gray-Prepaid-Smartphone-Locked-to-Straight-talk/20284461060', now: 99.88, was: 249, checked: '2026-11-28T06:34:18Z', rating: 3.8, reviews: 24, note: 'Locked to Straight Talk prepaid service.' }),

  // ── Electronics & smart home
  tg({ name: 'Amazon Fire TV Stick 4K', brand: 'Amazon', cat: 'electronics', kind: 'stick', store: 'amazon', url: A + 'B0G4XRP464', now: 19, was: 59, ribbon: '-68%' }),
  tg({ name: 'Roku Streaming Stick HD', brand: 'Roku', cat: 'electronics', kind: 'stick', store: 'bestbuy', url: 'https://www.bestbuy.com/product/roku-streaming-stick-hd-streaming-device-for-tv-with-voice-remote-black/J3PFCJQ6ST', now: 19, was: 39 }),
  tg({ name: 'Ring Battery Doorbell', brand: 'Ring', cat: 'electronics', kind: 'doorbell', store: 'amazon', url: A + 'B0FHJ7TKZM', now: 39, was: 99 }),
  tg({ name: 'Blink Mini 2K+ Indoor Camera', brand: 'Blink', cat: 'electronics', kind: 'camera', store: 'amazon', url: A + 'B0F3BC8661', now: 15, was: 39 }),
  tg({ name: 'Amazon Smart Plug', brand: 'Amazon', cat: 'electronics', kind: 'plug', store: 'amazon', url: A + 'B089DR29T6', now: 14, was: 24 }),
  tg({ name: 'Ring Solar Pathlight', brand: 'Ring', cat: 'electronics', kind: 'camera', store: 'amazon', url: A + 'B07YPB8TBS', now: 24, was: 34 }),
  tg({ name: 'Apple AirTag (2nd Gen)', brand: 'Apple', cat: 'electronics', kind: 'tracker_tag', store: 'amazon', url: A + 'B0GJTFXNRX', now: 18, was: 29 }),
  tg({ name: 'Kindle Colorsoft (16GB)', brand: 'Amazon', cat: 'electronics', kind: 'ereader', store: 'amazon', url: A + 'B0CGVSKR1G', now: 169, was: 289 }),
  tg({ name: 'Amazon Alexa Tablet 8', brand: 'Amazon', cat: 'electronics', kind: 'tablet', store: 'amazon', url: A + 'B0FDBNF2QK', now: 129, was: 229 }),
  tg({ name: 'Amazon Alexa Tablet 11 (128GB)', brand: 'Amazon', cat: 'electronics', kind: 'tablet', store: 'amazon', url: A + 'B0DN6YJH4S', now: 219, was: 379 }),
  tg({ name: 'Lenovo Tab One', brand: 'Lenovo', cat: 'electronics', kind: 'tablet', store: 'amazon', url: A + 'B0F1NHSFMF', now: 99, was: 139 }),

  // ── Watches & Accessories
  tg({ name: 'Apple Watch Series 12 (GPS, 42mm)', brand: 'Apple', cat: 'watches', kind: 'watch', store: 'amazon', url: A + 'B0HJB63G4M', now: 299, was: 399 }),
  tg({ name: 'Apple Watch SE 3 (GPS, 42mm)', brand: 'Apple', cat: 'watches', kind: 'watch', store: 'amazon', url: A + 'B0HJ9ZNRKT', now: 179, was: 249 }),
  tg({ name: 'Google Pixel Watch 5 (Wi-Fi, 41mm)', brand: 'Google', cat: 'watches', kind: 'watch', store: 'amazon', url: A + 'B0H7X25DRT', now: 299, was: 399 }),
  tg({ name: 'Garmin Forerunner 170 Music', brand: 'Garmin', cat: 'watches', kind: 'watch', store: 'amazon', url: A + 'B0H1F79N52', now: 299, was: 349 }),
  tg({ name: 'Oura Ring 5', brand: 'Oura', cat: 'watches', kind: 'ring', store: 'amazon', url: A + 'B0GRJZZ885', now: 299, was: 399 }),
  wm({ name: 'Reebok Laredo 19.5" Laptop Backpack, Black Camo', brand: 'Reebok', cat: 'watches', kind: 'bag', url: W + 'Reebok-Unisex-Adult-Laredo-19-5-Laptop-Backpack-Black-Camo/167145802', now: 25.2, was: 36, checked: '2026-11-28T06:37:23Z', rating: 4.7, reviews: 859 }),

  // ── Home Appliances
  tg({ name: 'Roborock Saros 20 Robot Vacuum & Mop', brand: 'Roborock', cat: 'appliances', kind: 'robot', store: 'amazon', url: A + 'B0G64MM1HM', now: 989, was: 1599, ribbon: 'Premium' }),
  tg({ name: 'Dyson PencilWash Wet & Dry Cleaner', brand: 'Dyson', cat: 'appliances', kind: 'vacuum', store: 'amazon', url: A + 'B0HBZ9FCC3', now: 247, was: 349 }),
  tg({ name: 'Bissell Little Green HydroRinse Portable Carpet Cleaner', brand: 'Bissell', cat: 'appliances', kind: 'cleaner', store: 'amazon', url: A + 'B0DJMP6T3N', now: 79, was: 99 }),
  wm({ name: 'Shark PowerPro Cordless Stick Vacuum, Pet (IZ370H)', brand: 'Shark', cat: 'appliances', kind: 'vacuum', url: W + 'Shark-PowerPro-Cordless-Stick-Vacuum-IZ370H/14567965283', now: 136, was: 329.99, checked: '2026-11-28T06:33:18Z', rating: 4.6, reviews: 128 }),
  wm({ name: 'MOVA E30 Pro Robot Vacuum & Mop, 19,000 Pa', brand: 'MOVA', cat: 'appliances', kind: 'robot', url: W + 'MOVA-E30-Pro-Robot-Vacuum-and-Mop-19-000-Pa-Suction-FlexBrush-Technology-Anti-Tangle-Trobowave-Duobrush/17556602265', now: 100, was: 188, checked: '2026-11-28T06:32:55Z', rating: 4.5, reviews: 20 }),
  wm({ name: 'Shark 500 sq ft True HEPA Air Purifier (HP100)', brand: 'Shark', cat: 'appliances', kind: 'purifier', url: W + 'Shark-500-Sq-Ft-True-HEPA-Air-Purifier-NanoSeal-Clean-Sense-IQ-Technology-Captures-Pet-Hair-Pet-Dander-Allergens-HP100-Charcoal-Gray/301887433', now: 88, was: 149, checked: '2026-11-28T06:33:38Z', rating: 4.6, reviews: 1898 }),
  wm({ name: 'Levoit Core 200S-P Smart Air Purifier, 675 sq ft', brand: 'Levoit', cat: 'appliances', kind: 'purifier', url: W + 'Levoit-Core-200S-P-675-Sq-Ft-3-Stage-Filtration-Smart-Air-Purifier-Gray/405934731', now: 66.46, was: 89.88, checked: '2026-11-28T06:33:49Z', rating: 4.6, reviews: 2667 }),

  // ── Home & Kitchen
  tg({ name: 'Ninja Air Fryer Pro 4-in-1, 5 Qt (AF141)', brand: 'Ninja', cat: 'kitchen', kind: 'airfryer', store: 'amazon', url: A + 'B0CSZ7WBYW', now: 78, was: 129 }),
  tg({ name: 'Nespresso Vertuo Pop+ Deluxe Coffee & Espresso Maker', brand: 'Nespresso', cat: 'kitchen', kind: 'coffee', store: 'amazon', url: A + 'B0HB7BTPPF', now: 98, was: 159 }),
  tg({ name: 'Keurig K-Express Single Serve Coffee Maker', brand: 'Keurig', cat: 'kitchen', kind: 'coffee', store: 'amazon', url: A + 'B0CCK2VYTX', now: 59, was: 109 }),
  tg({ name: 'Cosori TurboBlaze 9-in-1 Air Fryer', brand: 'Cosori', cat: 'kitchen', kind: 'airfryer', store: 'amazon', url: A + 'B0C33CHG99', now: 89, was: 119 }),
  tg({ name: 'Caraway Non-Stick Ceramic Dutch Oven with Lid', brand: 'Caraway', cat: 'kitchen', kind: 'pot', store: 'amazon', url: A + 'B09SS71NR6', now: 139, was: 165 }),
  tg({ name: 'CHEFMAN Indoor Pizza Oven', brand: 'Chefman', cat: 'kitchen', kind: 'oven', store: 'amazon', url: A + 'B0CGMGK7GK', now: 189, was: 399 }),
  tg({ name: 'Gotham Steel 20-Piece Cookware & Bakeware Set', brand: 'Gotham Steel', cat: 'kitchen', kind: 'cookware', store: 'homedepot', url: 'https://www.homedepot.com/p/Gotham-Steel-20-Piece-Aluminum-Ti-Ceramic-Nonstick-Cookware-and-Bakeware-Set-in-Graphite-1922/307959072', now: 139, was: 199 }),
  tg({ name: 'Owala FreeSip Insulated Water Bottle, 24 oz', brand: 'Owala', cat: 'kitchen', kind: 'bottle', store: 'amazon', url: A + 'B085DV8T75', now: 22, was: 29 }),
  wm({ name: 'KitchenAid Deluxe 4.5 Qt Tilt-Head Stand Mixer', brand: 'KitchenAid', cat: 'kitchen', kind: 'mixer', url: W + 'KitchenAid-Deluxe-Series-4-5-Quart-Tilt-Head-Stand-Mixer-with-Stainless-Bowl-Contour-Silver-KSM97CU/5152138331', now: 279, was: 389.99, src: 'tg', srcWas: 449, checked: '2026-11-28T06:25:17Z', ribbon: 'Gift pick' }),
  wm({ name: 'Gourmia 7 Qt Digital Air Fryer with View Window', brand: 'Gourmia', cat: 'kitchen', kind: 'airfryer', url: W + 'Gourmia-7-QT-Digital-Air-Fryer-with-Easy-View-Window-12-One-Touch-Presets/19450316567', now: 39, was: 99.99, checked: '2026-11-28T06:34:35Z', rating: 4.8, reviews: 7565 }),
  wm({ name: 'Gourmia 6-Slice French Door Air Fryer Toaster Oven', brand: 'Gourmia', cat: 'kitchen', kind: 'oven', url: W + 'Gourmia-Toaster-Oven-6-Slice-French-Door-Digital-Air-Fryer-with-Temperature-Probe-Stainless-Steel/17240474990', now: 55, was: 129, checked: '2026-11-28T06:34:37Z', rating: 4.2, reviews: 4961 }),
  wm({ name: 'Beautiful 10-in-1 6 Qt Multi-Cooker by Drew Barrymore', brand: 'Beautiful', cat: 'kitchen', kind: 'pot', url: W + 'Beautiful-10-in-1-6-Qt-Electric-Multi-Cooker-White-Icing-by-Drew-Barrymore/5449194708', now: 59, was: 79.83, checked: '2026-11-28T06:34:59Z', rating: 4.5, reviews: 20142 }),
  wm({ name: 'Beautiful 5.3 Qt Tilt-Head Stand Mixer, White Icing', brand: 'Beautiful', cat: 'kitchen', kind: 'mixer', url: W + 'Beautiful-5-3-Qt-Stand-Mixer-Lightweight-Powerful-with-Tilt-Head-White-Icing-by-Drew-Barrymore/578277331', now: 98.97, was: 125, checked: '2026-11-28T06:35:09Z', rating: 4.6, reviews: 12520 }),
  wm({ name: 'Keurig K-Duo Essentials Hot & Iced Coffee Maker + Carafe', brand: 'Keurig', cat: 'kitchen', kind: 'coffee', url: W + 'Keurig-K-Duo-Essentials-Hot-Iced-Single-Serve-K-Cup-Pod-Coffee-Maker-Carafe-Black/5091952167', now: 79, was: 139, checked: '2026-11-28T06:35:27Z', rating: 4.4, reviews: 22187 }),
  wm({ name: 'Keurig K-Express Essentials Single-Serve Coffee Maker', brand: 'Keurig', cat: 'kitchen', kind: 'coffee', url: W + 'Keurig-K-Express-Essentials-Black-Single-Serve-K-Cup-Pod-Coffee-Maker/12516374178', now: 35, was: 68.99, checked: '2026-11-28T06:35:29Z', rating: 4.4, reviews: 60105 }),
  wm({ name: "Nespresso Vertuo Pop by De'Longhi with Tasting Set", brand: 'Nespresso', cat: 'kitchen', kind: 'coffee', url: W + 'Nespresso-Vertuo-Pop-by-De-Longhi-Coffee-and-Espresso-Maker-with-Coffee-Tasting-Set-Black/2258193826', now: 59, was: 94.97, checked: '2026-11-28T06:35:38Z', rating: 4.4, reviews: 5180 }),
  wm({ name: 'Thyme & Table 35-Piece Ceramic Nonstick Cookware Set', brand: 'Thyme & Table', cat: 'kitchen', kind: 'cookware', url: W + 'Thyme-Table-35-Piece-Cookware-Bakeware-Ceramic-Nonstick-Set-Black/20080663664', now: 98, was: 190, checked: '2026-11-28T06:35:43Z', rating: 4.8, reviews: 173 }),
  wm({ name: 'T-fal Kitchen Solutions 21-Piece Ceramic Cookware Set', brand: 'T-fal', cat: 'kitchen', kind: 'cookware', url: W + 'T-fal-Kitchen-Solutions-Ceramic-Nonstick-21-Piece-Pots-and-Pans-Cookware-Set-Black/20165810849', now: 49, was: 119.99, checked: '2026-11-28T06:35:58Z', rating: 4.5, reviews: 1506 }),
  wm({ name: 'KitchenAid 13-Piece Knife Set with Shears & Board', brand: 'KitchenAid', cat: 'kitchen', kind: 'cookware', url: W + 'KitchenAid-13-Piece-Knife-Set-with-Shear-and-Cutting-Board-Japanese-Steel-Black/19729506001', now: 25, was: 97.93, checked: '2026-11-28T06:36:03Z', rating: 4.5, reviews: 66 }),
  wm({ name: 'Ninja NeverDull Essential 10-Piece Knife System', brand: 'Ninja', cat: 'kitchen', kind: 'cookware', url: W + 'Ninja-NeverDull-Essential-10-Piece-Knife-System-with-Built-In-Sharpener-Stain-Rust-Resistant-K12010-Black-and-Gray/235612468', now: 129, was: 149, checked: '2026-11-28T06:36:11Z', rating: 4.7, reviews: 2469 }),
  wm({ name: 'Ninja Grand Kitchen System 72 oz Blender + Processor', brand: 'Ninja', cat: 'kitchen', kind: 'mixer', url: W + 'Ninja-Grand-Kitchen-System-72-Oz-Blender-4-Presets-Smoothie-Chop-Dough-3-Speeds-1200W-KS500WMBK-Black/15954118527', now: 84, was: 149, checked: '2026-11-28T06:36:20Z', rating: 4.7, reviews: 2289 }),
  wm({ name: 'Ninja Professional Plus 72 oz Blender (BN705WM)', brand: 'Ninja', cat: 'kitchen', kind: 'mixer', url: W + 'Professional-Plus-Blender-Select-Series-1200W-BN705WM-Black/20112853098', now: 49, was: 89, checked: '2026-11-28T06:36:24Z', rating: 4.6, reviews: 1411 }),

  // ── Furniture
  tg({ name: 'LiberNovo Omni SE Dynamic Ergonomic Chair', brand: 'LiberNovo', cat: 'furniture', kind: 'chair', store: 'libernovo', url: 'https://libernovo.com/products/libernovo-omni-se-dynamic-ergonomic-chair', now: 609, was: 1099 }),
  tg({ name: 'Saatva Classic Mattress (Queen)', brand: 'Saatva', cat: 'furniture', kind: 'mattress', store: 'saatva', url: 'https://www.saatva.com/mattresses/saatva-classic', now: 1804, was: 2229 }),
  wm({ name: 'GTRACING GTWD-200 Ergonomic Gaming & Office Chair with Footrest', brand: 'GTRACING', cat: 'furniture', kind: 'chair', url: W + 'GTRACING-GTWD-200-Ergonomic-Gaming-Chair-with-Adjustable-Pillows-and-Footrest-White/5093546130', now: 79, was: 159.99, checked: '2026-11-28T06:36:43Z', rating: 4.4, reviews: 8694 }),

  // ── Fashion
  tg({ name: 'lululemon Glow Up Super-High-Rise Tight 25"', brand: 'lululemon', cat: 'fashion', kind: 'leggings', store: 'lululemon', url: 'https://shop.lululemon.com/p/glow-up-super-high-rise-tight-25/fvuyt9ynub?color=31382', now: 39, was: 118, ribbon: '-67%' }),
  wm({ name: "Wrangler ATG Men's Quilted All Terrain Jacket", brand: 'Wrangler', cat: 'fashion', kind: 'jacket', url: W + 'Wrangler-ATG-Men-s-Outdoor-Mock-neck-Quilited-Rugged-All-Terrain-Jacket-size-S-3XL/20088359324', now: 35, was: 60, checked: '2026-11-28T06:34:27Z' }),
  wm({ name: "Ozark Trail Men's Softshell Jacket, S-3XL", brand: 'Ozark Trail', cat: 'fashion', kind: 'jacket', url: W + 'Ozark-Trail-Men-s-Big-Men-s-Softshell-Jacket-Sizes-S-3XL/15121923878', now: 24.5, was: 37.98, checked: '2026-11-28T06:34:40Z', rating: 4.6, reviews: 754 }),
  wm({ name: "Hanes Beefy Men's Heavyweight Fleece Hoodie", brand: 'Hanes', cat: 'fashion', kind: 'jacket', url: W + 'Hanes-Beefy-Mens-Hoodie-Pullover-Hooded-Sweatshirt-Heavyweight-Fleece-S-XL/20164313248', now: 9, was: 27.98, checked: '2026-11-28T06:35:16Z', rating: 4.7, reviews: 558 }),
  wm({ name: "No Boundaries Women's Boxy Fleece Sweatshirt", brand: 'No Boundaries', cat: 'fashion', kind: 'jacket', url: W + 'No-Boundaries-Women-s-Boxy-Fleece-Sweatshirt-Midweight-Sizes-XXS-4X/20261253498', now: 8, was: 11.98, checked: '2026-11-28T06:35:07Z', rating: 4.6, reviews: 2158 }),

  // ── Shoes
  tg({ name: "Brooks Glycerin Max 2 Men's Road Running Shoe", brand: 'Brooks', cat: 'shoes', kind: 'shoe', store: 'brooks', url: 'https://www.brooksrunning.com/en_us/mens/shoes/road-running-shoes/glycerin-max-2/110479.html', now: 129, was: 200 }),
  tg({ name: "HOKA Challenger 8 Women's Trail Shoe", brand: 'HOKA', cat: 'shoes', kind: 'shoe', store: 'hoka', url: 'https://www.hoka.com/en/us/womens-trail/challenger-8/1168717.html', now: 124, was: 155 }),
  tg({ name: "HOKA Tecton X 3 Women's Trail Racing Shoe", brand: 'HOKA', cat: 'shoes', kind: 'shoe', store: 'hoka', url: 'https://www.hoka.com/en/us/womens-trail/tecton-x-3/1155114.html', now: 165, was: 275 }),
  wm({ name: "Skechers Men's Brenn Slip-On Athletic Sneaker", brand: 'Skechers', cat: 'shoes', kind: 'shoe', url: W + 'Skechers-Men-s-Brenn-Slip-On-Athletic-Shoe-Wide-Width-Available/18577963312', now: 40, was: 65, checked: '2026-11-28T06:35:52Z', rating: 4.5, reviews: 8903 }),

  // ── Beauty & Personal Care
  tg({ name: 'Medicube Overnight Collagen Jelly Gel Mask', brand: 'Medicube', cat: 'beauty', kind: 'mask', store: 'amazon', url: A + 'B0DGTMR754', now: 13, was: 20 }),
  tg({ name: 'Wavytalk Steamlift Pro Steam Straightener', brand: 'Wavytalk', cat: 'beauty', kind: 'dryer', store: 'amazon', url: A + 'B0H3P7H9T2', now: 79, was: 129 }),
  tg({ name: 'Laifen SE 2 Diffuser High-Speed Hair Dryer', brand: 'Laifen', cat: 'beauty', kind: 'dryer', store: 'amazon', url: A + 'B0FMYTB273', now: 104, was: 149 }),
  tg({ name: 'Laifen Wave Electric Toothbrush', brand: 'Laifen', cat: 'beauty', kind: 'toothbrush', store: 'amazon', url: A + 'B0F4KNC1XG', now: 53, was: 89 }),
  tg({ name: 'ZDEER Automatic Blood Pressure Monitor', brand: 'ZDEER', cat: 'beauty', kind: 'tracker', store: 'amazon', url: A + 'B0H8DJ7VDV', now: 107, was: 159 }),
  wm({ name: 'Philips Sonicare 3100 Series Electric Toothbrush', brand: 'Philips', cat: 'beauty', kind: 'toothbrush', url: W + 'Philips-Sonicare-3100-Series-Electric-Toothbrush-Sonic-Toothbrush-2-Intensity-Levels-Easystart-Feature-Smartimer-Quadpacer-14-Day-Runtime-Black-Model/20129519927', now: 29.96, was: 39.96, checked: '2026-11-28T06:33:24Z', rating: 4.4, reviews: 298 }),
  wm({ name: 'Philips Norelco 2400 Series Electric Shaver', brand: 'Philips', cat: 'beauty', kind: 'shaver', url: W + 'Philips-Norelco-2400-Series-Electric-Shaver-Deep-Black-X3001-90/2281256137', now: 34.96, was: 39.96, checked: '2026-11-28T06:34:27Z', rating: 4.3, reviews: 6248 }),
  wm({ name: 'Revlon One-Step Root Booster Round Hair Dryer', brand: 'Revlon', cat: 'beauty', kind: 'dryer', url: W + 'Revlon-One-Step-1-1-2-Root-Booster-Round-Hair-Dryer-Black/653738445', now: 34.97, was: 49.97, checked: '2026-11-28T06:39:45Z', rating: 4.1, reviews: 2187 }),

  // ── Fitness & Sports
  wm({ name: 'FitRx SmartBell 52.5 lb Adjustable Dumbbells', brand: 'FitRx', cat: 'fitness', kind: 'dumbbell', url: W + '52LB-DB/20174401332', now: 78, was: 199.99, checked: '2026-11-28T06:34:00Z', rating: 4.8, reviews: 3428, ribbon: 'Home gym' }),
  wm({ name: 'Sportspower BouncePro 14 ft Trampoline with Safety Net', brand: 'BouncePro', cat: 'fitness', kind: 'trampoline', url: W + 'Sportspower-BouncePro-14ft-Trampoline-Meets-ASTM-Safety-Standards-Heavy-Duty-Rust-Resistant-Steel-Frame-UV-Resistant-Jump-Mat-Safety-Net/5454929532', now: 199, was: 549, checked: '2026-11-28T06:39:31Z', rating: 4.3, reviews: 12865 }),
  wm({ name: 'Wilson Prestige Basketball, Size 7', brand: 'Wilson', cat: 'fitness', kind: 'ball', url: W + 'Wilson-Prestige-Basketball-Brown-Red-Blue-Size-7/20062103705', now: 10, was: 19.99, checked: '2026-11-28T06:39:17Z', rating: 4.7, reviews: 2553 }),
  tg({ name: 'Fitbit Inspire 3 Health & Fitness Tracker', brand: 'Fitbit', cat: 'fitness', kind: 'tracker', store: 'bestbuy', url: 'https://www.bestbuy.com/product/google-fitbit-inspire-3-health-fitness-tracker-works-with-android-and-ios-midnight-zen-2022/J3GWJ6S29F/sku/6514030', now: 69, was: 99 }),
  tg({ name: 'WHOOP 5.0 Peak Fitness Tracker (12-month membership)', brand: 'WHOOP', cat: 'fitness', kind: 'tracker', store: 'bestbuy', url: 'https://www.bestbuy.com/product/whoop-5-0-peak-health-and-fitness-tracker-12-month-membership-obsidian-2025/J3GW3TK8GT/sku/6621043', now: 199, was: 239 }),
  tg({ name: 'Theragun Prime Plus Massage Gun', brand: 'Therabody', cat: 'fitness', kind: 'massager', store: 'therabody', url: 'https://www.therabody.com/products/theragun-prime-plus', now: 349, was: 429 }),

  // ── Toys
  wm({ name: 'LEGO Technic Koenigsegg Jesko Absolut Grey Hypercar', brand: 'LEGO', cat: 'toys', kind: 'brick', url: W + 'LEGO-Technic-Koenigsegg-Jesko-Absolut-Grey-Hypercar-Sports-Car-Building-Toy-Set-Boys-Girls-Vehicle-Racing-Car-Kids-Buildable-Model-Kit-Sports-Car-Toy/5305163212', now: 24.99, was: 49.99, checked: '2026-11-28T06:35:31Z', rating: 4.7, reviews: 982 }),
  wm({ name: "LEGO Star Wars Kylo Ren's Command Shuttle (75406)", brand: 'LEGO', cat: 'toys', kind: 'brick', url: W + 'LEGO-Star-Wars-Kylo-Ren-s-Command-Shuttle-Model-Starship-Building-Kit-For-Adults-18-DIY-Collectible-Building-Set-Gift-for-Birthdays-75406/12448905125', now: 35, was: 69.99, checked: '2026-11-28T06:35:27Z', rating: 4.3, reviews: 300 }),
  wm({ name: 'LEGO Creator 3-in-1 Cute Animals: Red Panda (31394)', brand: 'LEGO', cat: 'toys', kind: 'brick', url: W + 'LEGO-Creator-3-1-Cute-Animals-Red-Panda-Building-Toy-Girls-Boys-Ages-8-3-Building-Options-Bookshelf-Bedroom-Decor-Gift-Idea-Kids-31394/18640609617', now: 15, was: 29.99, checked: '2026-11-28T06:35:29Z', rating: 4.8, reviews: 221 }),
  wm({ name: 'Barbie Skipper Babysitters Inc. Playset with Stroller', brand: 'Barbie', cat: 'toys', kind: 'doll', url: W + 'Barbie-Skipper-Babysitters-Inc-Playset-with-Skipper-Doll-Baby-Doll-Stroller-7-Accessories/17797505706', now: 10, was: 19.99, checked: '2026-11-28T06:35:44Z', rating: 4.7, reviews: 195 }),
  wm({ name: 'Hot Wheels Action Loop Cyclone Challenge Track Set', brand: 'Hot Wheels', cat: 'toys', kind: 'car', url: W + 'Hot-Wheels-Action-Loop-Cyclone-Challenge-Track-Set-with-5-Die-Cast-Toy-Cars-Walmart-Exclusive/18957021849', now: 20, was: 39.99, checked: '2026-11-28T06:35:53Z', rating: 4.6, reviews: 100 }),
  wm({ name: 'Hungry Hungry Hippos Board Game', brand: 'Hasbro', cat: 'toys', kind: 'gift', url: W + 'Hungry-Hungry-Hippos-Board-Game-for-Preschoolers-Ages-4-For-2-to-4-Players/2114763938', now: 9.79, was: 19.99, checked: '2026-11-28T06:36:24Z', rating: 4.6, reviews: 2878 }),
  wm({ name: 'Operation Electronic Board Game with Carrying Case', brand: 'Hasbro', cat: 'toys', kind: 'gift', url: W + 'Operation-Electronic-Board-Game-with-All-in-One-Carrying-Case-Kids-Games-6/5924705280', now: 10, was: 19.99, checked: '2026-11-28T06:36:26Z', rating: 4.6, reviews: 2444 }),

  // ── Outdoor & Travel
  wm({ name: 'Ozark Trail 6-Person Instant Cabin Tent', brand: 'Ozark Trail', cat: 'outdoor', kind: 'tent', url: W + 'Ozark-Trail-6-Person-Instant-Cabin-Tent-10-ft-x-9-ft-x-66-in-Recycled-Materials-Blue/17687153062', now: 102, was: 154, checked: '2026-11-28T06:36:42Z', rating: 4.3, reviews: 798 }),
  wm({ name: 'Ozark Trail 11-Person 3-Room Instant Cabin Tent', brand: 'Ozark Trail', cat: 'outdoor', kind: 'tent', url: W + 'Ozark-Trail-11-Person-Instant-Cabin-Tent-with-Private-Room-3-Room-Family-Camping-Tent-with-Awning/54644006', now: 119, was: 169.97, checked: '2026-11-28T06:36:48Z', rating: 4.3, reviews: 2490 }),
  wm({ name: 'Protégé Vacationer 20" Hardside Spinner Carry-On', brand: 'Protégé', cat: 'outdoor', kind: 'luggage', url: W + 'Prot-g-Vacationer-Navy-20-inch-Carry-On-Expandable-Hardside-Luggage-with-360-Spinner-Wheels-and-Divider-Pockets/10407172749', now: 24, was: 48, checked: '2026-11-28T06:36:53Z', rating: 4.4, reviews: 3625 }),
  wm({ name: 'Wrangler 20" Expandable 8-Wheel Rolling Carry-On, Navy', brand: 'Wrangler', cat: 'outdoor', kind: 'luggage', url: W + 'Wrangler-20-inch-Expandable-Rolling-Carry-on-w-360-8-Wheel-System-Navy/20000311590', now: 39, was: 160, checked: '2026-11-28T06:36:55Z', rating: 4.7, reviews: 25 }),
  wm({ name: 'American Tourister Cargo Max 21" Hardside Spinner', brand: 'American Tourister', cat: 'outdoor', kind: 'luggage', url: W + 'American-Tourister-Cargo-Max-21-Hardside-Carry-on-Spinner-Luggage-Single-Piece-Olive/173838448', now: 74, was: 86, checked: '2026-11-28T06:36:57Z', rating: 4.4, reviews: 2178 }),

  // ── Software & Digital
  wm({ name: 'Microsoft 365 Personal, 6-Month Subscription (Download)', brand: 'Microsoft', cat: 'software', kind: 'software', url: W + 'Microsoft-365-Personal-6-Month-Subscription-1-Person-Premium-Office-apps-1TB-OneDrive-Cloud-Storage-PC-Mac-Download/12367306340', now: 49, was: 59.97, checked: '2026-11-28T06:37:26Z', rating: 3.9, reviews: 137, cm: true }),
  wm({ name: 'TurboTax Standard 2026 Federal & State (Download)', brand: 'Intuit', cat: 'software', kind: 'software', url: W + 'TurboTax-Standard-2026-Federal-State-Tax-Return-Windows-11-Mac-15-Digital-Download/21378620541', now: 79.99, was: 114.99, checked: '2026-11-28T06:37:44Z', rating: 3, reviews: 2, cm: true }),
  tg({ name: 'Disney+ & Hulu Bundle with ads, per month for 12 months', brand: 'Disney+', cat: 'software', kind: 'stream', store: 'disney', url: 'https://www.disneyplus.com/', now: 4.99, was: 12.99, cm: true, note: 'Price per month; new and eligible subscribers.' }),
  tg({ name: 'Peacock Premium, per month (Black Friday offer)', brand: 'Peacock', cat: 'software', kind: 'stream', store: 'peacock', url: 'https://www.peacocktv.com/offer/blackfriday', now: 2.99, was: 8.99, cm: true, note: 'Price per month.' }),
  tg({ name: 'Apple TV, per month for 6 months', brand: 'Apple', cat: 'software', kind: 'stream', store: 'appletv', url: 'https://tv.apple.com/channel/tvs.sbd.4000', now: 6.99, was: 14.99, cm: true, note: 'Per month for 6 months, new and eligible subscribers; sign up before Nov 30.' }),
  tg({ name: 'Paramount+ Premium, per month for 2 months', brand: 'Paramount+', cat: 'software', kind: 'stream', store: 'paramount', url: 'https://www.paramountplus.com/', now: 2.99, was: 13.99, cm: true, note: 'Price per month for 2 months.' }),
];
