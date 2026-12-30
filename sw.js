// Keeps the website on the device after the first visit, so it opens without a connection.
// scripts/build-sw.mjs fills in the two values below for each build.
const CACHE = 'noorstead-f2f569b425d1';
const FILES = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-233b9ba64e7ddafd9d0375d90b991899.js","_expo/static/js/web/[id]-7c1e877381d3ffb3e7f823a6fa341242.js","_expo/static/js/web/[id]-cfd0c54e5b7d6b5d46d2805c03a21d5b.js","_expo/static/js/web/[n]-9780819fd43302f4ecd72291404b02ed.js","_expo/static/js/web/[prayer]-591f287b39f80c98b18f7b77cf5e4a50.js","_expo/static/js/web/[prayer]-90696ceadcf9b684372eb5c1e236b397.js","_expo/static/js/web/__common-f6f951ff13d4a70a10ae9f0b9844e322.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-84eaa9343d65b2b3daef3fe457749151.js","_expo/static/js/web/_layout-af37a33285176560e61a4cdda025fc9f.js","_expo/static/js/web/_layout-bb44f6871f13e096dbdbdba621eca7b1.js","_expo/static/js/web/adjust-a36b484ef1144e647443961e39beae6c.js","_expo/static/js/web/alerts-df8c950b23fa666a7967c1f94aa5502d.js","_expo/static/js/web/appearance-ce5157d407532dc2dd268aa15b3a93e5.js","_expo/static/js/web/asr-d81c9a916ddf343d1f2f13be9a5edf34.js","_expo/static/js/web/backup-1e193d61cf6b05ebb386c932f581997a.js","_expo/static/js/web/bookmarks-40ea52b30c83ff1e1ee92cd8b21b41b6.js","_expo/static/js/web/calculation-b9819695454e5f87e7f742d7ae06529f.js","_expo/static/js/web/calendar-8f494c4de7184ff00ec28042c730efd8.js","_expo/static/js/web/cities-b5746a3c648e68707f3000b0063bafcf.js","_expo/static/js/web/city-b0e3ba57e6b269a81b96efb65bb47151.js","_expo/static/js/web/date-5852c4b6270166880a6a5865bef60808.js","_expo/static/js/web/downloads-072fd76279a1f57e24fe469eac4332ec.js","_expo/static/js/web/duas-2b67adace471ea864e7045b8d1b5038c.js","_expo/static/js/web/entry-8d03b39d684c2ce33db11c3e6289f266.js","_expo/static/js/web/fasting-d9bae1730e2faa849f8f7d81dea05601.js","_expo/static/js/web/hijri-ec1b11e332194c8702a9e31fcca3da71.js","_expo/static/js/web/history-d4d858b5782fdb8c75a8a36bc1d5c0a3.js","_expo/static/js/web/index-236dafe632f67b15ac72c133af0a9d03.js","_expo/static/js/web/index-29f40c14538b51bb032a425823238b0b.js","_expo/static/js/web/index-37fb77f799fcc46aaaf1def8036a571e.js","_expo/static/js/web/index-5965d84abf631054fc36b2f053dde24a.js","_expo/static/js/web/index-b54c604cb680387d74ffaced24f496af.js","_expo/static/js/web/location-ba97e576a6638ae68ccc89aa9aabe3f0.js","_expo/static/js/web/make-up-97ebde933586903adf676808fa6a6fca.js","_expo/static/js/web/month-51e8b32ade3291f46502922aa484c25e.js","_expo/static/js/web/mosque-0dbe235fc9b28b821eef91b4aa075b68.js","_expo/static/js/web/own-dd6ec3ad7706e4f3ecc8852fed5b9d25.js","_expo/static/js/web/picture-bb20b1e565b8358f342d954f190f9f48.js","_expo/static/js/web/privacy-e51361607d287f3e264081c4f52fe4ce.js","_expo/static/js/web/qibla-b7f5ef31021f7cec9de8604bccdf6133.js","_expo/static/js/web/quran-88892898509b087f0025a885085087d8.js","_expo/static/js/web/quran-ar-cbd20e9296603fda8363ea60925e4701.js","_expo/static/js/web/quran-ar-plain-1673069f0ebd74e09198404cdf2ebd68.js","_expo/static/js/web/quran-ar-simple-c06a796766ffabc536bca358f2d99a13.js","_expo/static/js/web/quran-eb416d6139a2ea65d3923d74fbeab2f9.js","_expo/static/js/web/quran-en-988dc06e5093d24a13c5af9a7c7100e8.js","_expo/static/js/web/read-8f6efbecb7d78a6908fc069e666c69aa.js","_expo/static/js/web/reading-d48753a82b1b776ab6f14d0ac47a52bf.js","_expo/static/js/web/reminder-4fd801dcdd993f84eeba3b7fc2320a8f.js","_expo/static/js/web/share-fb233627abce707724362e9231c3ee46.js","_expo/static/js/web/sources-19fb5844e647bd77b7c43a70705b32d0.js","_expo/static/js/web/tasbih-3b5da4264edb64c2f0ac382053c271a0.js","_expo/static/js/web/tasbih-phrase-ff40c502ae0c8e5782c2c0dd9c019486.js","_expo/static/js/web/tasbih-sets-07818886552228813477b40f5eb09252.js","_expo/static/js/web/welcome-c1b3bb927cb003af05a0596734139551.js","_expo/static/js/web/write-7272a889f03ecf5816fce09806427de4.js","_expo/static/js/web/zakat-a17b1ea91bedb29c1e28803d1b1c24f3.js","_expo/static/js/web/zakat-date-504b8daf071833edc30d6550d392d1c3.js","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@2x.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@3x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@2x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@3x.png","assets/node_modules/@expo-google-fonts/amiri-quran/400Regular/AmiriQuran_400Regular.f294ac0b92a74fed1018c06af36af076.ttf","assets/node_modules/@expo-google-fonts/amiri/400Regular/Amiri_400Regular.5801fed976868a25cb76c6969c7d46bd.ttf","assets/node_modules/@expo-google-fonts/material-symbols/400Regular/MaterialSymbols_400Regular.57df64aad91e951e770d006dcdcc701a.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","icon-180.png","icon-192.png","icon-512.png","manifest.json","page-98d59a4dce97045def735bfb9a50d72d.html"];
const PAGE = 'page-98d59a4dce97045def735bfb9a50d72d.html';

// Browsers differ in how they write brackets in an address.
const key = (url) => { const u = new URL(url, self.registration.scope); return u.origin + encodeURI(decodeURIComponent(u.pathname)); };

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const queue = [...FILES];
    const worker = async () => {
      for (let f = queue.shift(); f; f = queue.shift()) {
        const k = key(f);
        // Names with a hash never change what they hold, so an earlier version's copy will do.
        const had = /[.-][0-9a-f]{32}\./.test(f) ? await caches.match(k) : undefined;
        const got = had ?? await fetch(k, { cache: 'reload' });
        if (!got.ok) throw new Error(f);
        await cache.put(k, got);
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith('noorstead-') && name !== CACHE) await caches.delete(name);
    await self.clients.claim();
  })());
});

/** The newest page when the network answers in time, else the saved one. */
async function page(request) {
  const saved = await caches.match(key(PAGE));
  if (!saved) return fetch(request);
  const late = new Promise((done) => setTimeout(done, 3000));
  // The host answers 404 with the app itself for addresses inside the app.
  const fresh = fetch(request).then((r) => (r.ok || r.status === 404 ? r : undefined), () => undefined);
  return (await Promise.race([fresh, late])) ?? saved;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') return event.respondWith(page(request));
  // Sound asks for parts of a file, which a saved copy cannot give.
  if (request.headers.has('range')) return;
  event.respondWith(caches.match(key(request.url)).then((r) => r ?? fetch(request)));
});
