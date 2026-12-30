// Keeps the website on the device after the first visit, so it opens without a connection.
// scripts/build-sw.mjs fills in the values below for each build.
const CACHE = 'noorstead-1604d508528d';
const FILES = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-233b9ba64e7ddafd9d0375d90b991899.js","_expo/static/js/web/Turning-71907df95cd83b11822067b635df20a8.js","_expo/static/js/web/[id]-09f24aa2478f4cc93781ef48e970c15f.js","_expo/static/js/web/[id]-13e34bba825ef690d3dd6057634f7801.js","_expo/static/js/web/[n]-f77d65e3b5a82cf6551df6053b3d7a39.js","_expo/static/js/web/[prayer]-286feacc4fae44b2b055fa50230880a6.js","_expo/static/js/web/[prayer]-5ad251c4e140352b173fe3c5ebecbe1f.js","_expo/static/js/web/__common-9323ee3e29826e0fbf26f2d3d08fd0cd.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-11bc782ed9b02cfa8f2f8d088de78bcd.js","_expo/static/js/web/_layout-2b174b92ed921c5812a7dd5f79cd2592.js","_expo/static/js/web/_layout-bb44f6871f13e096dbdbdba621eca7b1.js","_expo/static/js/web/abdulbaset-mujawwad-9e0f6406225512434f7ce24fc9ee2841.js","_expo/static/js/web/abdulbaset-murattal-986025d2497c8f91a9aa5435bb9eda24.js","_expo/static/js/web/adjust-375cba78b8041910cba144bdc8d052b3.js","_expo/static/js/web/alafasy-00fd32e3230bcd1f16869356614ffbf8.js","_expo/static/js/web/alerts-a39fa4a3593e42d12e4fbd529f9a9dcc.js","_expo/static/js/web/appearance-0040746c2e1cac39117354583fcc3f7d.js","_expo/static/js/web/asr-291548bdecb58004075a534cda31b3ea.js","_expo/static/js/web/backup-b7a2e4ef1f4f924b8fca461af5b0ee5e.js","_expo/static/js/web/calculation-0273165fc6a74e12bf0507e89878b120.js","_expo/static/js/web/calendar-bd21d9d07619510773351da5467f1fa8.js","_expo/static/js/web/cities-746ba82e361bad252a83ca75ee94deb2.js","_expo/static/js/web/city-a61274a896156995a368a4c860555539.js","_expo/static/js/web/date-923e913860277f4840851cffa3019e89.js","_expo/static/js/web/downloads-59f87c0761450d881d71df9d91e66667.js","_expo/static/js/web/duas-48c3079db00987fb2ed21e3a7f5ccb9b.js","_expo/static/js/web/entry-3e69d6eac3e760bef218c749060b94cb.js","_expo/static/js/web/fasting-5f63c7612a11a88b4128f3888e547c57.js","_expo/static/js/web/hijri-ef7de24437903dedd5814d45fca8d180.js","_expo/static/js/web/history-debf9cf21d1e2743ea9d37daa5107d0d.js","_expo/static/js/web/index-3a48e2a9bd997f8573479e1bb620a46f.js","_expo/static/js/web/index-7c60404bd022377d7a15e7d81253e393.js","_expo/static/js/web/index-be4d69d70166bc177c94b33d5204f9cc.js","_expo/static/js/web/index-c03a59ed33b8d2927b99b8ee6a182e6d.js","_expo/static/js/web/index-de83e27400535c42db769c57cf2705ac.js","_expo/static/js/web/location-71a8edd39152ba4224b59166d2bf27f5.js","_expo/static/js/web/make-up-c6405055da03eed5e461fab483c841ba.js","_expo/static/js/web/minshawi-mujawwad-581adc4eb63df223c0d9555fa3805929.js","_expo/static/js/web/minshawi-murattal-5c5db6b5063d53c5b0ce886a6cf6857b.js","_expo/static/js/web/month-ef1f2d155026771fb0498b20f2c6d779.js","_expo/static/js/web/mosque-681bcb65c69eb2ab55d38723ebb5a398.js","_expo/static/js/web/own-915b947f09263a0916fdb663be6e52a8.js","_expo/static/js/web/picture-211d38eec692185c4aa1b8677ca0415c.js","_expo/static/js/web/privacy-77fcec4123272dcdf9b57cb3f88ac3e4.js","_expo/static/js/web/qibla-224231328cc1a2f66f02fac0748f4667.js","_expo/static/js/web/quran-3f351ab61abcec5f7e1a1c7cf3b2104d.js","_expo/static/js/web/quran-40d6cb5a12b002b362eea7172c19d5fc.js","_expo/static/js/web/quran-ar-496d342f83539185ec89163cf288c17f.js","_expo/static/js/web/quran-ar-plain-a19567628ef3f0a79366fccf8c891727.js","_expo/static/js/web/quran-ar-simple-11fc6d95fa795174aaef1d54bc33d51a.js","_expo/static/js/web/quran-en-65dcbdbfb4bba7717e0fdd1642aa025a.js","_expo/static/js/web/read-fc858e30c3cf098530d70aba10760c32.js","_expo/static/js/web/reading-0bf0450e67ca382f85df2ea63e72727b.js","_expo/static/js/web/reminder-300006073811d899009d392418ad8464.js","_expo/static/js/web/rifai-f54e430015548036a64ab867c102aea3.js","_expo/static/js/web/share-fe7724e1fa6717f3e8d8c5bbbe18c8c5.js","_expo/static/js/web/shatri-a82c6a8ace50d6c1e573a30b5bf88d83.js","_expo/static/js/web/shuraym-daf7269497de15175524e32dd372dd54.js","_expo/static/js/web/similar-7382d3aaedba4f39a11c9562889df628.js","_expo/static/js/web/sources-24dfdf8406bba91facef5d2b326ba90d.js","_expo/static/js/web/sudais-257066b2e27880360bf0d3c6d343bf71.js","_expo/static/js/web/tafsir-d462cbf44a29e1dd903a220bbb2912f0.js","_expo/static/js/web/tajweed-8e8c5b2b23e0fa6e12839b81b93c4882.js","_expo/static/js/web/tasbih-d3ccf122903aba5a0cc749159e05b320.js","_expo/static/js/web/tasbih-phrase-2afc8dc072006cbdd4e2ce9ab214c018.js","_expo/static/js/web/tasbih-sets-c3c6fe71cb256488378a3f6a4080f5b2.js","_expo/static/js/web/welcome-4077e178d472a5018b740ed1403e421f.js","_expo/static/js/web/write-3ca5a29c01f5da1878dcdab9b8a047ec.js","_expo/static/js/web/zakat-8928cb9c89fbf40027e4991e1962eb75.js","_expo/static/js/web/zakat-date-a0254b23dd93a897a6a2e1123ffc6849.js","assets/assets/fonts/icons.995e47998e54d64e0a6425d63c501617.ttf","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@2x.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@3x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@2x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@3x.png","assets/node_modules/@expo-google-fonts/amiri-quran/400Regular/AmiriQuran_400Regular.f294ac0b92a74fed1018c06af36af076.ttf","assets/node_modules/@expo-google-fonts/amiri/400Regular/Amiri_400Regular.5801fed976868a25cb76c6969c7d46bd.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","icon-180.png","icon-192.png","icon-512.png","manifest.json","page-5683cbaab2a98e8d2db7e76152c689bb.html"];
const LATER = ["_expo/static/js/web/translation-bn-8438d02332bb3725cc1b8bd5eb3f6e06.js","_expo/static/js/web/translation-es-7fadb145c5e803c66d1799b4036a6699.js","_expo/static/js/web/translation-fa-c8eb8bbc32856c7b5e3451071b76a7d0.js","_expo/static/js/web/translation-fr-465998dcd3f9473ac2fbbbdd28ef7acb.js","_expo/static/js/web/translation-hi-0a4358bfe5d6ae7fa53bf50eeef676d0.js","_expo/static/js/web/translation-id-187913a730eea8e13cf017ca3cab5be9.js","_expo/static/js/web/translation-notes-bn-9fd5e1e74546030cb4ced17d2bf10bc6.js","_expo/static/js/web/translation-notes-es-e4e8c2e1399710b59acc0bda2e6dcf86.js","_expo/static/js/web/translation-notes-fr-8d929a283631e71b557a9d899eff582c.js","_expo/static/js/web/translation-notes-hi-b78e7e88b91d620860337c0ea12ac23a.js","_expo/static/js/web/translation-notes-id-223c3f7f33e184d828b8e785f448eeb1.js","_expo/static/js/web/translation-notes-tr-522404375c909d9d7c0f51a66e58224d.js","_expo/static/js/web/translation-notes-ur-88a3681a006f991517719d0fcc1d4078.js","_expo/static/js/web/translation-tr-612a3eff6e23d8f2c296d667a1d7e2a3.js","_expo/static/js/web/translation-ur-a230de464e62a81bb1b09497680489f7.js","assets/node_modules/@expo-google-fonts/noto-nastaliq-urdu/400Regular/NotoNastaliqUrdu_400Regular.4537f856ebf024967b0314068f623d4d.ttf"];
const PAGE = 'page-5683cbaab2a98e8d2db7e76152c689bb.html';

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
    // Translations opened in an earlier version stay saved.
    for (const f of LATER) {
      const had = await caches.match(key(f));
      if (had) await cache.put(key(f), had);
    }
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
  event.respondWith((async () => {
    const k = key(request.url);
    const saved = await caches.match(k);
    if (saved) return saved;
    const got = await fetch(request);
    if (got.ok && LATER.some((f) => key(f) === k)) {
      const copy = got.clone();
      event.waitUntil(caches.open(CACHE).then((cache) => cache.put(k, copy)).catch(() => {})); // Without room to save it, it still opens.
    }
    return got;
  })());
});
