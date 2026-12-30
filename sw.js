// Keeps the website on the device after the first visit, so it opens without a connection.
// scripts/build-sw.mjs fills in the values below for each build.
const CACHE = 'noorstead-c9dc3e751bea';
const FILES = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-5a0e0f675cada930fd2e639602c309e8.js","_expo/static/js/web/Turning-2f69924a72ebc2bb98e08c8bd1c25741.js","_expo/static/js/web/[id]-4b2598f3768c2a03db6b00b296c6921e.js","_expo/static/js/web/[id]-da517f220095ad9f788d59bee347c47a.js","_expo/static/js/web/[n]-19996cb75f835f00551c7a5bd5ae01d9.js","_expo/static/js/web/[prayer]-467096869c0f729443e5710bdd0c041a.js","_expo/static/js/web/[prayer]-b07289f3c4704ac8c3f806b3beea7dfa.js","_expo/static/js/web/__common-26f7466c84b5ef8292b5c465d59b9808.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-0f143673516a162db8ff624380857077.js","_expo/static/js/web/_layout-5007d94619a8abe776269724b1327cc6.js","_expo/static/js/web/_layout-921b0ba42ed9c28ebfeed3c2990d2811.js","_expo/static/js/web/abdulbaset-mujawwad-9e0f6406225512434f7ce24fc9ee2841.js","_expo/static/js/web/abdulbaset-murattal-986025d2497c8f91a9aa5435bb9eda24.js","_expo/static/js/web/adjust-9142bb81a9012994818f7dc5f8a885e9.js","_expo/static/js/web/alafasy-00fd32e3230bcd1f16869356614ffbf8.js","_expo/static/js/web/alerts-7dbfd8f93f3e77a82939da9273d96fcd.js","_expo/static/js/web/appearance-0f438446b2a0c66af603174eb4d0a7e2.js","_expo/static/js/web/asr-48874c95c5a700be33bdd1fc99a82149.js","_expo/static/js/web/backup-71eea81e14a31e6958f0c6fafb31e677.js","_expo/static/js/web/calculation-d57e2e5126de50cfbb252c2facc0c8ea.js","_expo/static/js/web/calendar-4b9edc314af24d24057f6b55e5d810c5.js","_expo/static/js/web/cities-746ba82e361bad252a83ca75ee94deb2.js","_expo/static/js/web/city-f9403839c6293cbf92a6d1b510fd8a4b.js","_expo/static/js/web/date-8ef3d46d1ca1d160676d6f1d8d4c933d.js","_expo/static/js/web/downloads-6c5afb6dd49576750806235997fd3333.js","_expo/static/js/web/duas-21f333c44379356f162793521b50136b.js","_expo/static/js/web/entry-61c5ff1378de349f0ec9a1eb3d21c820.js","_expo/static/js/web/fasting-c627744ece47e6f5b47f737d8a00bf4f.js","_expo/static/js/web/hijri-31bb22d282545082916f6353f6a139cd.js","_expo/static/js/web/history-cb8cf084e292ab64be02a20f3b54c76a.js","_expo/static/js/web/index-439e790cfb598fd16bcd19477c65ca64.js","_expo/static/js/web/index-74cd0345493c197706f3af6974cff7f3.js","_expo/static/js/web/index-9a7c31c691e14c654e24d95eaa0f1576.js","_expo/static/js/web/index-9e0214215f01c6a9e11f561f19137599.js","_expo/static/js/web/index-d89c05de1f64c86beaddfa424c17bb12.js","_expo/static/js/web/location-844c4257910d27fcccd7e4e549ccc312.js","_expo/static/js/web/make-up-0ce2c4233dc5476097a0439eb66b2079.js","_expo/static/js/web/minshawi-mujawwad-581adc4eb63df223c0d9555fa3805929.js","_expo/static/js/web/minshawi-murattal-5c5db6b5063d53c5b0ce886a6cf6857b.js","_expo/static/js/web/month-ab217fac28d4979bf8da154843ac37ee.js","_expo/static/js/web/mosque-a3cf4ee1a8772fcfbef1b92479f1ace1.js","_expo/static/js/web/own-c8e20db7960c899a519aaf9356c0dce2.js","_expo/static/js/web/picture-1d7583302e4a3ec87ba8c47ef45a087b.js","_expo/static/js/web/privacy-71fc239c010617b47d7ac32961467aea.js","_expo/static/js/web/qibla-5fefa295c2028ad3a8f2638d3fd812a4.js","_expo/static/js/web/quran-3ef98b50e67d4641a5f1dcaa933cf1b2.js","_expo/static/js/web/quran-ar-496d342f83539185ec89163cf288c17f.js","_expo/static/js/web/quran-ar-plain-a19567628ef3f0a79366fccf8c891727.js","_expo/static/js/web/quran-ar-simple-11fc6d95fa795174aaef1d54bc33d51a.js","_expo/static/js/web/quran-c4d42a439b34b7aae2180883c780fca3.js","_expo/static/js/web/quran-en-65dcbdbfb4bba7717e0fdd1642aa025a.js","_expo/static/js/web/read-9053504977a045fd322f0a1c716c70e2.js","_expo/static/js/web/reading-4f3017f2d0154527b9df467bf2c5b98b.js","_expo/static/js/web/reminder-4b206626777ef89b103cb5ed336d112b.js","_expo/static/js/web/rifai-f54e430015548036a64ab867c102aea3.js","_expo/static/js/web/share-7648fb1f3664061a22e7b1e15f6db67e.js","_expo/static/js/web/shatri-a82c6a8ace50d6c1e573a30b5bf88d83.js","_expo/static/js/web/shuraym-daf7269497de15175524e32dd372dd54.js","_expo/static/js/web/similar-7382d3aaedba4f39a11c9562889df628.js","_expo/static/js/web/sources-8dd0815e005da03ef04adeaab29a321c.js","_expo/static/js/web/sudais-257066b2e27880360bf0d3c6d343bf71.js","_expo/static/js/web/tajweed-8e8c5b2b23e0fa6e12839b81b93c4882.js","_expo/static/js/web/tasbih-ed642d66891a2d3a6e9ae86d7afe1807.js","_expo/static/js/web/tasbih-phrase-6fc179740b4231149e2a606efa019c0b.js","_expo/static/js/web/tasbih-sets-beeff62347305790aa7afe5209a82705.js","_expo/static/js/web/welcome-a24d83957595ece70b999d81870fd745.js","_expo/static/js/web/write-f86752be935a8c666a40af1a0b22b32c.js","_expo/static/js/web/zakat-aa7f8ff562d8059f833c0db213fc3dce.js","_expo/static/js/web/zakat-date-f999f749a03eb7ff35e310c40b885a9a.js","assets/assets/fonts/icons.4c1a79b190e6bf65a004b657c7ef58d4.ttf","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@2x.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@3x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@2x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@3x.png","assets/node_modules/@expo-google-fonts/amiri-quran/400Regular/AmiriQuran_400Regular.f294ac0b92a74fed1018c06af36af076.ttf","assets/node_modules/@expo-google-fonts/amiri/400Regular/Amiri_400Regular.5801fed976868a25cb76c6969c7d46bd.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","icon-180.png","icon-192.png","icon-512.png","manifest.json","page-90443f9b55bb7607ab1708ec5794c9e7.html"];
const LATER = ["_expo/static/js/web/translation-bn-8438d02332bb3725cc1b8bd5eb3f6e06.js","_expo/static/js/web/translation-es-7fadb145c5e803c66d1799b4036a6699.js","_expo/static/js/web/translation-fa-c8eb8bbc32856c7b5e3451071b76a7d0.js","_expo/static/js/web/translation-fr-465998dcd3f9473ac2fbbbdd28ef7acb.js","_expo/static/js/web/translation-hi-0a4358bfe5d6ae7fa53bf50eeef676d0.js","_expo/static/js/web/translation-id-187913a730eea8e13cf017ca3cab5be9.js","_expo/static/js/web/translation-notes-bn-9fd5e1e74546030cb4ced17d2bf10bc6.js","_expo/static/js/web/translation-notes-es-e4e8c2e1399710b59acc0bda2e6dcf86.js","_expo/static/js/web/translation-notes-fr-8d929a283631e71b557a9d899eff582c.js","_expo/static/js/web/translation-notes-hi-b78e7e88b91d620860337c0ea12ac23a.js","_expo/static/js/web/translation-notes-id-223c3f7f33e184d828b8e785f448eeb1.js","_expo/static/js/web/translation-notes-tr-522404375c909d9d7c0f51a66e58224d.js","_expo/static/js/web/translation-notes-ur-88a3681a006f991517719d0fcc1d4078.js","_expo/static/js/web/translation-tr-612a3eff6e23d8f2c296d667a1d7e2a3.js","_expo/static/js/web/translation-ur-a230de464e62a81bb1b09497680489f7.js"];
const PAGE = 'page-90443f9b55bb7607ab1708ec5794c9e7.html';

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
