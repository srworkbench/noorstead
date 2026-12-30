// Keeps the website on the device after the first visit, so it opens without a connection.
// scripts/build-sw.mjs fills in the two values below for each build.
const CACHE = 'noorstead-82f9bbcbaa0b';
const FILES = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-5a0e0f675cada930fd2e639602c309e8.js","_expo/static/js/web/[id]-284d3ca648115da24f6ca55061ea8545.js","_expo/static/js/web/[id]-d1d3e894d20882dec1fdaa727cb0ec21.js","_expo/static/js/web/[n]-826e058334984655d3a77a9b15a6abc0.js","_expo/static/js/web/[prayer]-1c0f441e4f71d99311f2a92215ae8079.js","_expo/static/js/web/[prayer]-f56810849502d603f32ff7778a4f5925.js","_expo/static/js/web/__common-9199ff52df6737b957c9692f99763835.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-4c8eee6c8b21a878415801ed41b34e5b.js","_expo/static/js/web/_layout-6c9c8defed082c0afda1b2a02a09fc66.js","_expo/static/js/web/_layout-dd9b614aa20e7b467c83b135d6fc2431.js","_expo/static/js/web/adjust-bb6f41b6692f735d4590526fa5f9389d.js","_expo/static/js/web/alerts-9fc17661273605a227a7da593782bf6c.js","_expo/static/js/web/appearance-9c8fb779e8334821cf671df31eb74632.js","_expo/static/js/web/asr-f911a434661c0ee1b84885569d9c1756.js","_expo/static/js/web/backup-5a30fe758b210cc3a21a95cf99168f12.js","_expo/static/js/web/bookmarks-9e4b4d706b72bb231118bd076bc7e6cd.js","_expo/static/js/web/calculation-7226290280ba83be438cf226917c6eda.js","_expo/static/js/web/calendar-56cfbce802d109cfd824452fbbb2f18a.js","_expo/static/js/web/cities-0b3c4aa2dca9ffc023758b10b5eab415.js","_expo/static/js/web/city-b41d4bb7d70a79a38ead32367ce31c28.js","_expo/static/js/web/date-520145af59170fa317da223525bf0d35.js","_expo/static/js/web/downloads-8cce673dcef2266079879798088a541e.js","_expo/static/js/web/duas-a4b04d32e6e3ba31ee305e3a759caace.js","_expo/static/js/web/entry-3ba30d810c46d94246cfd041b7a196ad.js","_expo/static/js/web/fasting-108bd166b3ff3d103cafb55a79ad9ffa.js","_expo/static/js/web/hijri-8051c781adc11801a0b11724f52281d1.js","_expo/static/js/web/history-963e885dceed78e754ae3ad56ef47a91.js","_expo/static/js/web/index-23f49945062b1ee8c1f4bd48d9e4f2d8.js","_expo/static/js/web/index-6695860fc05081f086da7a1f34cfaeea.js","_expo/static/js/web/index-d594c5926a2e3af82cc121179b5eb3e3.js","_expo/static/js/web/index-d9b46ece768a496dcdc2b65deb1f84f0.js","_expo/static/js/web/index-e1114672a42629ceba9105beaa121e9a.js","_expo/static/js/web/location-29b8721391746ad23afcacf5318de646.js","_expo/static/js/web/make-up-afacc6f11c46a7a1bc611c046dcef024.js","_expo/static/js/web/month-16124eb7eda5f769664631c9e8e63b18.js","_expo/static/js/web/mosque-b0f1c73225c32722226872b8150b598a.js","_expo/static/js/web/own-204597b0cc7e7a30ded2534a186fbda6.js","_expo/static/js/web/picture-00455d05cd6dc2d4fcf2ca8c00136c39.js","_expo/static/js/web/privacy-c1e95c6ae5bbc1e2c2267cae77514503.js","_expo/static/js/web/qibla-87e9908300b0715fe12cd3943c5a75fc.js","_expo/static/js/web/quran-1890fc44fc88a1f1c5ba44bfca737b4b.js","_expo/static/js/web/quran-341a424f6a0d0f66998331b28784c0a7.js","_expo/static/js/web/quran-ar-f51e13a719ca9ac090e83d48f04c4ee0.js","_expo/static/js/web/quran-ar-plain-271aeaa01e6d1c9bbd21c6ed4840ba49.js","_expo/static/js/web/quran-ar-simple-4a31171b2a69b4d58c75d350bf6cbde1.js","_expo/static/js/web/quran-en-c8e798cb0237d080a3bcb0a5cabbc229.js","_expo/static/js/web/read-7db3b2e81d35515ed4bd84c5a65132af.js","_expo/static/js/web/reading-fa28ff72860271b9a6bcdbeec613b953.js","_expo/static/js/web/reminder-0e25a3f3058ffc232f642e470d17eab4.js","_expo/static/js/web/share-f25724c9a701e5eff5416306db6588b5.js","_expo/static/js/web/sources-41a7e066c5e31b54c37d1f6d0c113d1b.js","_expo/static/js/web/tasbih-05e274caa2f35e8230952d61451249a2.js","_expo/static/js/web/tasbih-phrase-22cbb0e62d54d8ce9bc29378a6e73dc0.js","_expo/static/js/web/tasbih-sets-36ae0a01988474bd43c363ad47fce675.js","_expo/static/js/web/welcome-e168ba868f889f2783b94880ae323bed.js","_expo/static/js/web/write-f5a554212c0404aea15358c35f35fc4a.js","_expo/static/js/web/zakat-186f49ced2db0ae34461ccb9568c2340.js","_expo/static/js/web/zakat-date-7c96416bba33361ff707bd873111f3dd.js","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@2x.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@3x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@2x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@3x.png","assets/node_modules/@expo-google-fonts/amiri-quran/400Regular/AmiriQuran_400Regular.f294ac0b92a74fed1018c06af36af076.ttf","assets/node_modules/@expo-google-fonts/amiri/400Regular/Amiri_400Regular.5801fed976868a25cb76c6969c7d46bd.ttf","assets/node_modules/@expo-google-fonts/material-symbols/400Regular/MaterialSymbols_400Regular.57df64aad91e951e770d006dcdcc701a.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","icon-180.png","icon-192.png","icon-512.png","manifest.json","page-6d65a9db2cf4a03d0cdbfe49deeaad9c.html"];
const PAGE = 'page-6d65a9db2cf4a03d0cdbfe49deeaad9c.html';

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
