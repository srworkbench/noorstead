// Keeps the website on the device after the first visit, so it opens without a connection.
// scripts/build-sw.mjs fills in the two values below for each build.
const CACHE = 'noorstead-6aa1217c1d01';
const FILES = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-4b3113ff1d6a1d8a947b7324546a3da4.js","_expo/static/js/web/[id]-624e9d946c3cbf090a6518b24af958e9.js","_expo/static/js/web/[id]-649744acfbf6c9745548c6771bd72cc1.js","_expo/static/js/web/[n]-9d4810d7c712c2d4850dc97068c85e6b.js","_expo/static/js/web/[prayer]-302e17f7f30efbc641f5f6fd2f69e232.js","_expo/static/js/web/[prayer]-a47a40f8821d33a7b9c503440854abd3.js","_expo/static/js/web/__common-002638b8b073aeffe632f478b95009db.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-0581ad24f297b0d43de489d63a879755.js","_expo/static/js/web/_layout-b8cd507cd6d3c548f3f92eea43b6c5ea.js","_expo/static/js/web/_layout-c1222926158a764c0a02a0dada75eb59.js","_expo/static/js/web/adjust-09edabe925e2843096f5ff73acb3964e.js","_expo/static/js/web/alerts-b379a2b5253b0994ea8232e7e8b0e436.js","_expo/static/js/web/appearance-ff7d14e272cf944d66bb062e509156e0.js","_expo/static/js/web/asr-f8a55b835f645f099214cf5f6dbb3dc4.js","_expo/static/js/web/backup-ddd16f6ce0ae8ce072cab24827858631.js","_expo/static/js/web/bookmarks-18fdebf0916cdbde121f11e30d161848.js","_expo/static/js/web/calculation-44cfccdc29c9f98d778a266ec6d0d948.js","_expo/static/js/web/calendar-290c8c04b6f399e4078554cd28c1f920.js","_expo/static/js/web/cities-e7174f39825d2aafe4bd25ef59c66c79.js","_expo/static/js/web/city-d6d146b160c11f6d0ff084d9f7144cf7.js","_expo/static/js/web/date-3ce0d0af35c2cd6fb7f683281ca3aede.js","_expo/static/js/web/downloads-f0b6ed01fd10811ef19496120a054b03.js","_expo/static/js/web/duas-698e52341bf766f904982f94003fe856.js","_expo/static/js/web/entry-e43efdb7b4872a0ba6f4e0925ef56dc9.js","_expo/static/js/web/fasting-ab46caaa2e3a31cd970ba38086a11b4a.js","_expo/static/js/web/hijri-b400fe46338fd01cbbc1b50bd64bced8.js","_expo/static/js/web/history-893819be37b96415a49c1ddfb5cf51c2.js","_expo/static/js/web/index-2cb7f80c7e06d0b8de47c936b8e5f471.js","_expo/static/js/web/index-8ab5a7565dafa57347f28e35f354b823.js","_expo/static/js/web/index-9dce4ec7d8d62bcb8d143c31398341bc.js","_expo/static/js/web/index-d626445ce9dc347a4627c335a7ed3832.js","_expo/static/js/web/index-ecbe3ed82d388c59d5478ddd1d0eb509.js","_expo/static/js/web/location-0a3bb0e67aa0c4840359962c68aac8ee.js","_expo/static/js/web/make-up-7f60b62d4531fa3c5ac0274bcedd0da7.js","_expo/static/js/web/month-f219a1163eba68025f388e041c7bfba4.js","_expo/static/js/web/own-1635a24eef1acab4226264a8a1850576.js","_expo/static/js/web/picture-027de102ca554b2343c84204fc2ee0ac.js","_expo/static/js/web/privacy-b52f0353ca94c99fdbce05d73090637c.js","_expo/static/js/web/qibla-0fc4608bae8d3c708c09f1b3bffd22e6.js","_expo/static/js/web/quran-1a8dda2b1748b7d4b415858cdbca99cf.js","_expo/static/js/web/quran-58b91107955f741dc52176109c5dd764.js","_expo/static/js/web/quran-ar-8a9057cfb465097c6b79384791eb2c59.js","_expo/static/js/web/quran-ar-plain-7878b8bba95e7a1137b744747dfffef1.js","_expo/static/js/web/quran-ar-simple-f6a83bc6db3e2f14c0209a32280da06f.js","_expo/static/js/web/quran-en-3b859f7e71a4c29f2208807536989637.js","_expo/static/js/web/read-8c4037768713f5b67c5d1b77ed786b19.js","_expo/static/js/web/reading-67b0a5a4727ca0d00f9ecf9a96aa4529.js","_expo/static/js/web/reminder-6f413adcb86d2a81994c47a0fa104280.js","_expo/static/js/web/sources-b8ec57caf2593a2d2f8b0e1fbe422ab3.js","_expo/static/js/web/tasbih-4db6d0d37fa1d922fe35ddd97b5c0c83.js","_expo/static/js/web/tasbih-phrase-ddb6efa49667aaf2b20551b71291f473.js","_expo/static/js/web/tasbih-sets-e327856ca392b00f7cbf6901d3259fc3.js","_expo/static/js/web/welcome-cadf3376f507789b0d990d8740b43b3f.js","_expo/static/js/web/write-f0f73a0c1b5ba518f6ba30474cf14778.js","_expo/static/js/web/zakat-126553ac03a4dedcb6e982bfa890240b.js","_expo/static/js/web/zakat-date-a5163ee52bedb75fc2aea21e7ad9a9c2.js","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@2x.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@3x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@2x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@3x.png","assets/node_modules/@expo-google-fonts/amiri-quran/400Regular/AmiriQuran_400Regular.f294ac0b92a74fed1018c06af36af076.ttf","assets/node_modules/@expo-google-fonts/amiri/400Regular/Amiri_400Regular.5801fed976868a25cb76c6969c7d46bd.ttf","assets/node_modules/@expo-google-fonts/material-symbols/400Regular/MaterialSymbols_400Regular.57df64aad91e951e770d006dcdcc701a.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","icon-180.png","icon-192.png","icon-512.png","manifest.json","page-1804d70ccf2f5d291cdd0f8ed733257f.html"];
const PAGE = 'page-1804d70ccf2f5d291cdd0f8ed733257f.html';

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
