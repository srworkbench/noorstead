// Keeps the website on the device after the first visit, so it opens without a connection.
// scripts/build-sw.mjs fills in the two values below for each build.
const CACHE = 'noorstead-72ccbfd5d61e';
const FILES = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-4856510e89b83726bc87c6ab2c688008.js","_expo/static/js/web/[id]-22193c6a25e558c1724ad077547fe218.js","_expo/static/js/web/[id]-ae1a287bd6044e39629b1e8d85e10332.js","_expo/static/js/web/[prayer]-016dbdad5a5a8e78124e01479db271ee.js","_expo/static/js/web/[prayer]-1a4c61b07bd393a06143278ffccc2463.js","_expo/static/js/web/__common-ccf3e96a0b65698df29d1a0199ea7ffb.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-004e8fde4711b8cf359f54b886950966.js","_expo/static/js/web/_layout-6f9f5f48f68a0dbaa0fa2afbf33c65c4.js","_expo/static/js/web/_layout-f3277d13175ec33f2820a53b17f2b316.js","_expo/static/js/web/adjust-32629209b7d5ff418054e4cf2cad5fee.js","_expo/static/js/web/alerts-dfd1c0dd5befc905989542537e8c2e80.js","_expo/static/js/web/appearance-869ffdb3a89518b8624726a31c362d26.js","_expo/static/js/web/asr-32d8ee53ef99c5d8a4498dc9e64669ee.js","_expo/static/js/web/backup-9cbed5de17fbe15770a380328d4e140e.js","_expo/static/js/web/bookmarks-c01bb0ae67301f9a8e7ad57da084f6e2.js","_expo/static/js/web/calculation-9c506b8ef0329574b3107646e4de6743.js","_expo/static/js/web/calendar-6564ea804951a3998a8d4e47af6ac434.js","_expo/static/js/web/cities-d46d31e2375140162481f05fb9a77cf8.js","_expo/static/js/web/city-f2173d9091191b122d541d6ce3e3cd4b.js","_expo/static/js/web/date-e95f3e47d480571bd05dbb242f15360a.js","_expo/static/js/web/duas-e819c27f0dc0dabcd357139802688088.js","_expo/static/js/web/entry-6a254cd080168f31738845ac8914d38e.js","_expo/static/js/web/fasting-5a39fca4538c27e56f3bb48f09ae0f60.js","_expo/static/js/web/hijri-27b911c0c67747cc729e4ece79444356.js","_expo/static/js/web/history-b1bb8e4af0b902edbca8b7a42be3d9e4.js","_expo/static/js/web/index-1e334ef60a50f136365126203964f1ba.js","_expo/static/js/web/index-5ee1ea0aac98abc53258b6d426b73448.js","_expo/static/js/web/index-d8596c131f2d44956e336101ec04883c.js","_expo/static/js/web/index-e3dfc4df2393dcd3521f93b9e3c0e36e.js","_expo/static/js/web/location-26028480d95d974309fd55990df8be74.js","_expo/static/js/web/make-up-09c37c1679dc1f0ba7ed0efb5c0d17ff.js","_expo/static/js/web/month-f5614f69a2bc4feccc5c4e284660862b.js","_expo/static/js/web/own-3db9d31fae8cb90278d4d096c31d44b2.js","_expo/static/js/web/privacy-c5b856f3897d91ae14b4f9538ea38de7.js","_expo/static/js/web/qibla-88b9ccb1b5bc81dcfc63ad515eda54c6.js","_expo/static/js/web/quran-4a30571fb0a5c312d227f0825f45b67a.js","_expo/static/js/web/quran-ar-5c72d83427b64ea9aa11fb10f7ef0c92.js","_expo/static/js/web/quran-ar-plain-f484da3a500461e5e6b2eaa93cb840b0.js","_expo/static/js/web/quran-ar-simple-2ee575d5723c779c2ff860754172f37d.js","_expo/static/js/web/quran-en-f1d1a51a25d9380c8cbc3e2b935b40a1.js","_expo/static/js/web/quran-ff61dafc69d0b98eeddea8a1866ef467.js","_expo/static/js/web/read-7b613cc6e734454bd104bb862749b67b.js","_expo/static/js/web/reading-22dd230568e97e1d1864ee1bc81a0f36.js","_expo/static/js/web/reminder-52af09e42d002f37539835c499e97890.js","_expo/static/js/web/sources-ca0f63994341a18ce0dd8b753be15480.js","_expo/static/js/web/tasbih-6566f5d3b5f55c6b93e356024373eae6.js","_expo/static/js/web/tasbih-phrase-27213e7150fcef8ec99193f48affcd04.js","_expo/static/js/web/tasbih-sets-bfc4e682c922388fed0d5c3226649fe8.js","_expo/static/js/web/welcome-23228bc1922ddcbf418c87e6458730f0.js","_expo/static/js/web/write-45f2f3fa9bd5345888507498427f38cc.js","_expo/static/js/web/zakat-5e91ff8cf74de823ea622ef3f83a42b7.js","_expo/static/js/web/zakat-date-3c8f3ab39af82edab06e75ac498a1c7e.js","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@2x.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@3x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@2x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@3x.png","assets/node_modules/@expo-google-fonts/amiri-quran/400Regular/AmiriQuran_400Regular.f294ac0b92a74fed1018c06af36af076.ttf","assets/node_modules/@expo-google-fonts/amiri/400Regular/Amiri_400Regular.5801fed976868a25cb76c6969c7d46bd.ttf","assets/node_modules/@expo-google-fonts/material-symbols/400Regular/MaterialSymbols_400Regular.57df64aad91e951e770d006dcdcc701a.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","icon-180.png","icon-192.png","icon-512.png","manifest.json","page-118ed8bebf09f3783362ee2dccb4bcb4.html"];
const PAGE = 'page-118ed8bebf09f3783362ee2dccb4bcb4.html';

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
