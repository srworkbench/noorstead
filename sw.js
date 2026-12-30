// Keeps the website on the device after the first visit, so it opens without a connection.
// scripts/build-sw.mjs fills in the two values below for each build.
const CACHE = 'noorstead-a1c8e43f6a3b';
const FILES = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-87efbe4e7b238b2f30e408a64bfc48f3.js","_expo/static/js/web/[id]-53eb2e2e96acb8dd48674cb34f9d9922.js","_expo/static/js/web/[id]-d0927d6b86e72589eed84b39f752e7b5.js","_expo/static/js/web/[n]-a48ba4a347677868b3cfd266758936e0.js","_expo/static/js/web/[prayer]-4a327ff48e4e7713f18434b5917e1542.js","_expo/static/js/web/[prayer]-e45eae0d27a67eb5e63be376a11cd0d7.js","_expo/static/js/web/__common-defd78a80c241f03dcce90d7cecdd066.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-64314c86609fba46d5c376c03a953dc0.js","_expo/static/js/web/_layout-79f522f8b77a4e569abff7b8d1ea70bc.js","_expo/static/js/web/_layout-bd6c69a088f116842998812becca8f58.js","_expo/static/js/web/adjust-0943abe891d4adb12e4037b07a69221d.js","_expo/static/js/web/alerts-be4cd5f572adbf78b2b662a683a3f471.js","_expo/static/js/web/appearance-fe26dfb8704db4d10bd1c110caf39d5b.js","_expo/static/js/web/asr-c7cc65f087b09f9e8932c28f2808b5ce.js","_expo/static/js/web/backup-0b768fa768011fd886302d636dc0a884.js","_expo/static/js/web/bookmarks-a109b76d247c46a4f5ec5f6ad2f1ae80.js","_expo/static/js/web/calculation-e14c8cdc711cc0e53717133ee6b09498.js","_expo/static/js/web/calendar-5ab54ecd8dbfe2415f924b006f1ef91b.js","_expo/static/js/web/cities-005e60987d584234bec1075c048318a9.js","_expo/static/js/web/city-8d11b4fc6d6ae9206fc312b32536b855.js","_expo/static/js/web/date-e6169ba2c550d12f2bf73e642dfc78ce.js","_expo/static/js/web/downloads-12ac44fe232114f7ffc782186dc7f85f.js","_expo/static/js/web/duas-9c713a8103bf194ad9d15bdd3bd1c69b.js","_expo/static/js/web/entry-f4c0af9f24b45a994e827f032afaf51d.js","_expo/static/js/web/fasting-57d881d77c2b42f061ce8a7240f4110b.js","_expo/static/js/web/hijri-2df18911bee22b8894515479be865485.js","_expo/static/js/web/history-5bfbf66a987de07058f8bc8c166b97b6.js","_expo/static/js/web/index-246742b1be04b919a8fd63f87a5262a2.js","_expo/static/js/web/index-2d6725d1696363b36a1dc890a2cf505a.js","_expo/static/js/web/index-6b09534dfd4af69b6a318132e5701e90.js","_expo/static/js/web/index-6cc2d46e70f7d9e2b2f8f8f2c254479a.js","_expo/static/js/web/index-ae06cf8cb8a82b82ac9b5d31af6bb03f.js","_expo/static/js/web/location-b6cda373e73a38ce1e5b0b76b057858d.js","_expo/static/js/web/make-up-4871b57c0f4313d8984cae4dc1fae670.js","_expo/static/js/web/month-0ccbaf623ff53f64b20a00118f1d53a1.js","_expo/static/js/web/own-02e20446995020fc6306afacf9367868.js","_expo/static/js/web/privacy-3d4ab8025ab9b3bbc1e08fe764ce3f75.js","_expo/static/js/web/qibla-27361774f88b2d6b35d2c605482478da.js","_expo/static/js/web/quran-560bd05d41fd980e1a67ea98c29e85ad.js","_expo/static/js/web/quran-a514d009ceb4ad8ddc2af02089985765.js","_expo/static/js/web/quran-ar-9d69e60f354723ad34e4a47e8035838c.js","_expo/static/js/web/quran-ar-plain-7eb74786a32b5e2e8f9f19dccc291ddf.js","_expo/static/js/web/quran-ar-simple-0560f97efc0593bc3c798c5f4aa26652.js","_expo/static/js/web/quran-en-8faa7cfb7a3864a1b5cda6d869cca727.js","_expo/static/js/web/read-7ce2a3086d26162cb2d30538f399716e.js","_expo/static/js/web/reading-e45f0ba5b995ad603926bcd668c6cdfd.js","_expo/static/js/web/reminder-f8cf83a17bf7c0205a45aba96a889f69.js","_expo/static/js/web/sources-5269223c5f80096c8924fd8f72c5485a.js","_expo/static/js/web/tasbih-af8eb2aabe5e84a0f747a2bc36ace09a.js","_expo/static/js/web/tasbih-phrase-4176196cafe4eca0f3d2147d7b679912.js","_expo/static/js/web/tasbih-sets-0683c57dab4bcc3eed6146c1868bb0b9.js","_expo/static/js/web/welcome-65d64d57205099dee1bbcb50b599b3db.js","_expo/static/js/web/write-8567e6f6def5f679e451b71fce551f4a.js","_expo/static/js/web/zakat-7551aedf17ec054dbbd3f4de48becfa8.js","_expo/static/js/web/zakat-date-a1beac5a9e178028ff77b2fe69882968.js","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@2x.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@3x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@2x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@3x.png","assets/node_modules/@expo-google-fonts/amiri-quran/400Regular/AmiriQuran_400Regular.f294ac0b92a74fed1018c06af36af076.ttf","assets/node_modules/@expo-google-fonts/amiri/400Regular/Amiri_400Regular.5801fed976868a25cb76c6969c7d46bd.ttf","assets/node_modules/@expo-google-fonts/material-symbols/400Regular/MaterialSymbols_400Regular.57df64aad91e951e770d006dcdcc701a.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","icon-180.png","icon-192.png","icon-512.png","manifest.json","page-7f2712ecef22d23bb01397e0159f2b26.html"];
const PAGE = 'page-7f2712ecef22d23bb01397e0159f2b26.html';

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
