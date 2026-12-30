// Keeps the website on the device after the first visit, so it opens without a connection.
// scripts/build-sw.mjs fills in the two values below for each build.
const CACHE = 'noorstead-c36f6a62d2f0';
const FILES = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-4b3113ff1d6a1d8a947b7324546a3da4.js","_expo/static/js/web/[id]-4d98ba15a2abd894dfb5ffeb1185573b.js","_expo/static/js/web/[id]-a7ebf2476d0975f16c6fca132a104e07.js","_expo/static/js/web/[n]-9d4810d7c712c2d4850dc97068c85e6b.js","_expo/static/js/web/[prayer]-26be3b148f190f00374bc97591de481c.js","_expo/static/js/web/[prayer]-86c29d8f1f5b71dcabd244270d1161e1.js","_expo/static/js/web/__common-6bae0fe3357ed694ec3fb85ba8b2e1a6.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-0581ad24f297b0d43de489d63a879755.js","_expo/static/js/web/_layout-09d39d8c978abcbb84a2d05aaec580ab.js","_expo/static/js/web/_layout-f6c006520f87c2dbeb50fd587208acf2.js","_expo/static/js/web/adjust-db008682c1e84cb3c9b1231e8dd772e3.js","_expo/static/js/web/alerts-454770fce18fb8587e7df433a1fc156d.js","_expo/static/js/web/appearance-373518f29b38c23c1b6d28c0f1838c49.js","_expo/static/js/web/asr-0a92520e853bb9d118dc4a10a2c7972a.js","_expo/static/js/web/backup-5f24a4fc5b20ca6d49ae279f02e56a47.js","_expo/static/js/web/bookmarks-ebc9fe4582bf91306281835a532f87d6.js","_expo/static/js/web/calculation-b768e91e5350b4d143ce907605ecc9b0.js","_expo/static/js/web/calendar-41d682ebbf2f4bbb57e3111609b87049.js","_expo/static/js/web/cities-e7174f39825d2aafe4bd25ef59c66c79.js","_expo/static/js/web/city-076086d0d1e127a866aa7b678fbb58c5.js","_expo/static/js/web/date-3ce0d0af35c2cd6fb7f683281ca3aede.js","_expo/static/js/web/downloads-c61cee494f5273fdec39bd3c30329c04.js","_expo/static/js/web/duas-698e52341bf766f904982f94003fe856.js","_expo/static/js/web/entry-81c0ad269a3b4a65c42bca800fcc1874.js","_expo/static/js/web/fasting-8104a24b9538176e2586689dcf01ed5f.js","_expo/static/js/web/hijri-b55606a73409f97411a28da7ce41b4aa.js","_expo/static/js/web/history-ad73bb00b4549b6fcf8d29a5cf82a17f.js","_expo/static/js/web/index-2cb7f80c7e06d0b8de47c936b8e5f471.js","_expo/static/js/web/index-3771f922dad56911a5e5f6d21afda59a.js","_expo/static/js/web/index-9a70038a8b7ae426156d76ebb5cb0886.js","_expo/static/js/web/index-a34158aca303cc347ecd7322199feaef.js","_expo/static/js/web/index-c58a39771b280986b767415ee17efa88.js","_expo/static/js/web/location-0a3bb0e67aa0c4840359962c68aac8ee.js","_expo/static/js/web/make-up-9ad0409322e5b05596e747376ba47330.js","_expo/static/js/web/month-e98459980f29ef3c2f85636a83b57952.js","_expo/static/js/web/own-1635a24eef1acab4226264a8a1850576.js","_expo/static/js/web/picture-64dea12a4e675111c3c8f03cbb28f51a.js","_expo/static/js/web/privacy-b52f0353ca94c99fdbce05d73090637c.js","_expo/static/js/web/qibla-5643b91505cdb781903c1c742ec0477c.js","_expo/static/js/web/quran-59f44896b4ae14a762ab8a13a552ed82.js","_expo/static/js/web/quran-ar-8a9057cfb465097c6b79384791eb2c59.js","_expo/static/js/web/quran-ar-plain-7878b8bba95e7a1137b744747dfffef1.js","_expo/static/js/web/quran-ar-simple-f6a83bc6db3e2f14c0209a32280da06f.js","_expo/static/js/web/quran-bf35840d20457ef5f1ed0de569d04cc1.js","_expo/static/js/web/quran-en-3b859f7e71a4c29f2208807536989637.js","_expo/static/js/web/read-b65fe58a62321dac352b3b3cb3f57604.js","_expo/static/js/web/reading-d4c4364d3051911c873d983354ca4ec3.js","_expo/static/js/web/reminder-698fde2538d9799e7e4d303a2ef9e07d.js","_expo/static/js/web/sources-b8ec57caf2593a2d2f8b0e1fbe422ab3.js","_expo/static/js/web/tasbih-e02ff3308c60f42ce6a78d023898d31d.js","_expo/static/js/web/tasbih-phrase-ddb6efa49667aaf2b20551b71291f473.js","_expo/static/js/web/tasbih-sets-10cbade37f966d21ef4c7a0328133593.js","_expo/static/js/web/welcome-7a2cc45f2773547fd3672e408ee27797.js","_expo/static/js/web/write-f0f73a0c1b5ba518f6ba30474cf14778.js","_expo/static/js/web/zakat-679e1261a8376258139f604fa436df9e.js","_expo/static/js/web/zakat-date-e988247ce164e721063495636d9485b3.js","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@2x.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@3x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@2x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@3x.png","assets/node_modules/@expo-google-fonts/amiri-quran/400Regular/AmiriQuran_400Regular.f294ac0b92a74fed1018c06af36af076.ttf","assets/node_modules/@expo-google-fonts/amiri/400Regular/Amiri_400Regular.5801fed976868a25cb76c6969c7d46bd.ttf","assets/node_modules/@expo-google-fonts/material-symbols/400Regular/MaterialSymbols_400Regular.57df64aad91e951e770d006dcdcc701a.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","icon-180.png","icon-192.png","icon-512.png","manifest.json","page-52310ee41af97c9e2adc5301bd0518d4.html"];
const PAGE = 'page-52310ee41af97c9e2adc5301bd0518d4.html';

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
