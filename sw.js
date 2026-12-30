// Keeps the website on the device after the first visit, so it opens without a connection.
// scripts/build-sw.mjs fills in the two values below for each build.
const CACHE = 'noorstead-03152d46be13';
const FILES = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-233b9ba64e7ddafd9d0375d90b991899.js","_expo/static/js/web/Turning-71907df95cd83b11822067b635df20a8.js","_expo/static/js/web/[id]-643f4f0160344e04095af1e6d0455246.js","_expo/static/js/web/[id]-e0c0af45a0a258434cae55afc0d6ec15.js","_expo/static/js/web/[n]-18d78204ea7eca511ecd5f0ce82ad683.js","_expo/static/js/web/[prayer]-c7fc565bcbc2008b86076e7fdea45bed.js","_expo/static/js/web/[prayer]-d98ed763bddbf4624dd10182d74a9a85.js","_expo/static/js/web/__common-95ab3d4f4c93d4e2443637ca4f5aaea5.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-34b865fe6e9b775b31d234b0e123b953.js","_expo/static/js/web/_layout-b40035e1e0a3470f9ac1c7727c5f1104.js","_expo/static/js/web/_layout-bb44f6871f13e096dbdbdba621eca7b1.js","_expo/static/js/web/adjust-5ffeb733e265dc6a8c680fd74c89fca7.js","_expo/static/js/web/alerts-283dcf714100242d054d18b8e7faec87.js","_expo/static/js/web/appearance-79c7e690b46e0dc4876be585515a151c.js","_expo/static/js/web/asr-4fdb7a58636c759ba9ff271b98fc57c1.js","_expo/static/js/web/backup-962108369c37482dc19788d88c7bbc59.js","_expo/static/js/web/bookmarks-5e29f48eacfd368f21db42236b1ce2dd.js","_expo/static/js/web/calculation-d7fe487829b8f708214cc41cf0e9d944.js","_expo/static/js/web/calendar-36958e4ed3824935d1f557695c04d170.js","_expo/static/js/web/cities-83bf7a9823eb59bc144a1b4cc34c17c4.js","_expo/static/js/web/city-b0e3ba57e6b269a81b96efb65bb47151.js","_expo/static/js/web/date-9aa973bb9cc3e5fed496246d846032f8.js","_expo/static/js/web/downloads-398ba9b8efa38fc2e6ccd49bc9b013d4.js","_expo/static/js/web/duas-48c3079db00987fb2ed21e3a7f5ccb9b.js","_expo/static/js/web/entry-6a69f3f599f05e227045a3cc6adda8f0.js","_expo/static/js/web/fasting-7a9fa9332a7fc0681a773847dd7443e6.js","_expo/static/js/web/hijri-f513486d0f62ca457ef5fb22d0fa5534.js","_expo/static/js/web/history-8396a0e20111dc2ac02e8f32e88f367d.js","_expo/static/js/web/index-0757645acdd4e856db5f17b0618e197b.js","_expo/static/js/web/index-29f40c14538b51bb032a425823238b0b.js","_expo/static/js/web/index-3b339816076024c2e67e53ded4e7159d.js","_expo/static/js/web/index-d3d7e118ea9c157bf3ae3201d139c66f.js","_expo/static/js/web/index-d9d5ee5924985a3cbdf42448960bfe28.js","_expo/static/js/web/location-688e815a5f64bc25c39de66ecf9b9bd5.js","_expo/static/js/web/make-up-d66dd89792d020a73fdbe93d4891735d.js","_expo/static/js/web/month-eb2b0be5a1e1326563c436298cf1369a.js","_expo/static/js/web/mosque-a9b785f7dd628186a1d2597ff1638c1a.js","_expo/static/js/web/own-39c5e127435fa1cf83efa2795ab63517.js","_expo/static/js/web/picture-31d23ae16998184f8b1e21c0478b8f7b.js","_expo/static/js/web/privacy-e51361607d287f3e264081c4f52fe4ce.js","_expo/static/js/web/qibla-224231328cc1a2f66f02fac0748f4667.js","_expo/static/js/web/quran-8d9a126a88254fb3d7b6f8e1df76a4ee.js","_expo/static/js/web/quran-9cbefbad14fd15792492057194dee7e1.js","_expo/static/js/web/quran-ar-61845d1cb391e03b7efd0fc88d310621.js","_expo/static/js/web/quran-ar-plain-254e3aa8d9521b1b67d42865ac1e36af.js","_expo/static/js/web/quran-ar-simple-f79775a91ebd863af978c2a06e05ce8f.js","_expo/static/js/web/quran-en-487e23572436e14aa1b9a25d3131f315.js","_expo/static/js/web/read-aa9afc9ccc246855c9e5a51b4d274424.js","_expo/static/js/web/reading-9664f26dcd02e602bc53bf165fec5850.js","_expo/static/js/web/reminder-651dfb2434f2a764cc7e9cdfcd62aa2d.js","_expo/static/js/web/share-12faf791d921a3d50e9a57c0e502f58c.js","_expo/static/js/web/sources-d7bd2fc44ba9ba62c4b987ab98b2bde6.js","_expo/static/js/web/tasbih-e726a8cf72fd31debdf8c874ad7dd792.js","_expo/static/js/web/tasbih-phrase-9f1650272cd2aacf68234a77c983d7b5.js","_expo/static/js/web/tasbih-sets-7518cfa157ee2bda69dd300efc3aa4fd.js","_expo/static/js/web/welcome-8b7d58cb34b5ff8dc35d9ba7fcd9d5df.js","_expo/static/js/web/write-933fbcbce81711d87496d52d0a6ad44c.js","_expo/static/js/web/zakat-8c5cf601e7eeb0bcb6d4183ee5180342.js","_expo/static/js/web/zakat-date-bd482c2bd8cde28e5a1e8eb7fd568d7a.js","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@2x.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@3x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@2x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@3x.png","assets/node_modules/@expo-google-fonts/amiri-quran/400Regular/AmiriQuran_400Regular.f294ac0b92a74fed1018c06af36af076.ttf","assets/node_modules/@expo-google-fonts/amiri/400Regular/Amiri_400Regular.5801fed976868a25cb76c6969c7d46bd.ttf","assets/node_modules/@expo-google-fonts/material-symbols/400Regular/MaterialSymbols_400Regular.57df64aad91e951e770d006dcdcc701a.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","icon-180.png","icon-192.png","icon-512.png","manifest.json","page-af149514b84a88552b79e178b14e537f.html"];
const PAGE = 'page-af149514b84a88552b79e178b14e537f.html';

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
