// Keeps the website on the device after the first visit, so it opens without a connection.
// scripts/build-sw.mjs fills in the two values below for each build.
const CACHE = 'noorstead-20e4dde538ad';
const FILES = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-e37f0e76055220e19fbfdf920e2223f7.js","_expo/static/js/web/[id]-2be106c9bc3d66b429688e50968df5c8.js","_expo/static/js/web/[id]-505b7209a6f5776ace76061784dc5760.js","_expo/static/js/web/[n]-188e845c1a9f45d603e57da061b2667b.js","_expo/static/js/web/[prayer]-57919e793ca22f9c4e0faf37626c7b9c.js","_expo/static/js/web/[prayer]-7da3c5b2f01ad447c1205bb35b113c38.js","_expo/static/js/web/__common-d560e5cf33f3b5da93b714f8ad35923b.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-462a32886b52b5c2f0132c5190148746.js","_expo/static/js/web/_layout-85e234aedce3293b02db47e70ac1143a.js","_expo/static/js/web/_layout-912aaa3674b3409c1440b34802400140.js","_expo/static/js/web/adjust-74d75a8d8eb736f18210e4883553f5ee.js","_expo/static/js/web/alerts-c436a14031e7a18758d566b996ac2993.js","_expo/static/js/web/appearance-4cfb124f26cf965e6d608f91c31974c3.js","_expo/static/js/web/asr-daa645bcadc588545768404f5a031b00.js","_expo/static/js/web/backup-969288797903e897435fbe275dbf5973.js","_expo/static/js/web/bookmarks-2e67a986b78544ad3f8c4d23b54e2721.js","_expo/static/js/web/calculation-891c4100243bc30f74d8f9212d1a79dc.js","_expo/static/js/web/calendar-507c20b0cf3ca3ff37ead114eb0b6e99.js","_expo/static/js/web/cities-c24e6b1d09cc38117330e184436fc4e1.js","_expo/static/js/web/city-5165f6ab7a56d5e3236e8de1c23ddef8.js","_expo/static/js/web/date-fd598ca3fbc5c5ae379e26031c59301a.js","_expo/static/js/web/duas-c3b17c2c225dc42df2d96440b2e3fbee.js","_expo/static/js/web/entry-a175bcac47d84cf8b4c5380dc3cae398.js","_expo/static/js/web/fasting-d80fbc75ca17aab800e518a9932e37dc.js","_expo/static/js/web/hijri-dfbfb61cb09454e193cebc5502364f38.js","_expo/static/js/web/history-b1ac1d4b94ec000360638dc90097f1a7.js","_expo/static/js/web/index-a759016c608932bcba47a9e5c79439d7.js","_expo/static/js/web/index-cfdc914adee2a52fd50c4765d24080ee.js","_expo/static/js/web/index-d6c7a9e350cfd49ec3de33dfa0ea0343.js","_expo/static/js/web/index-e94b3314a058d382ad6681f61b4f0744.js","_expo/static/js/web/index-f56e5830fa4e7575bcbaad686629d793.js","_expo/static/js/web/location-3752c79becc3099b385be9fa10f5774e.js","_expo/static/js/web/make-up-853c59ffd399802ece438a2ee5e8b436.js","_expo/static/js/web/month-ed7c0ae851b7793e483183eb087cdb23.js","_expo/static/js/web/own-5b02887a7f2f3c16626b1e2d678042c7.js","_expo/static/js/web/privacy-ac87d3813ed9aca36161f8f57c6b4783.js","_expo/static/js/web/qibla-831ec6bf1b94ddb679716d06b2349aea.js","_expo/static/js/web/quran-25109c792216f65ed27d20424fb6770e.js","_expo/static/js/web/quran-3dbfd5c0ae2e42508c0e0c7ce00e59a5.js","_expo/static/js/web/quran-ar-f3a6d315d37f229654c8ae1e9f2e57b8.js","_expo/static/js/web/quran-ar-plain-ce71309c2146ccb802c8e67bf825b0df.js","_expo/static/js/web/quran-ar-simple-37b68c076f75d047542cbe834e5e2a6a.js","_expo/static/js/web/quran-en-7e3a705cb133c125f050d8952ba09547.js","_expo/static/js/web/read-2a80d4e08444aae0a372f935ab1218f1.js","_expo/static/js/web/reading-deed3282bf0b2fde8b48ca22c2fd9f8f.js","_expo/static/js/web/reminder-918fe5106a3a0b26b060e4ac99ebfd12.js","_expo/static/js/web/sources-e3937a2362f73abd3c9478f9e0032abf.js","_expo/static/js/web/tasbih-1bc42e143b6a70b0f143ba344f723cde.js","_expo/static/js/web/tasbih-phrase-afd74169409011b3c78be098d454ddd5.js","_expo/static/js/web/tasbih-sets-422711a2a2cf20e2af342143441ce41d.js","_expo/static/js/web/welcome-1aefabacc271192aa71abc025becf32b.js","_expo/static/js/web/write-399b75efa47aa3f61b1725b1fc184ef5.js","_expo/static/js/web/zakat-bec129ed0286514cc2f3f52d9d49a1e7.js","_expo/static/js/web/zakat-date-caec3e1c5b6761893193d2153797bd83.js","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@2x.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@3x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@2x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@3x.png","assets/node_modules/@expo-google-fonts/amiri-quran/400Regular/AmiriQuran_400Regular.f294ac0b92a74fed1018c06af36af076.ttf","assets/node_modules/@expo-google-fonts/amiri/400Regular/Amiri_400Regular.5801fed976868a25cb76c6969c7d46bd.ttf","assets/node_modules/@expo-google-fonts/material-symbols/400Regular/MaterialSymbols_400Regular.57df64aad91e951e770d006dcdcc701a.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","icon-180.png","icon-192.png","icon-512.png","manifest.json","page-3a9d67dda97fa1a90ee96df4cc048085.html"];
const PAGE = 'page-3a9d67dda97fa1a90ee96df4cc048085.html';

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
