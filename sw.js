// Keeps the website on the device after the first visit, so it opens without a connection.
// scripts/build-sw.mjs fills in the two values below for each build.
const CACHE = 'noorstead-ab2123880e34';
const FILES = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-5a0e0f675cada930fd2e639602c309e8.js","_expo/static/js/web/Turning-2f69924a72ebc2bb98e08c8bd1c25741.js","_expo/static/js/web/[id]-068db1e09c1f7594903e3798517a079f.js","_expo/static/js/web/[id]-33bf7a529aa9390bc2685007fd7d061c.js","_expo/static/js/web/[n]-fc7962cad6ef4248a4bc905ce1b29caa.js","_expo/static/js/web/[prayer]-8be9be5ef1daa3004fb75a26c19ba4d3.js","_expo/static/js/web/[prayer]-b07289f3c4704ac8c3f806b3beea7dfa.js","_expo/static/js/web/__common-c0b8e897317b38c1ff7657a19ddfe732.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-0f143673516a162db8ff624380857077.js","_expo/static/js/web/_layout-2cea0f746a889af7bdb5cffc5f0d22a9.js","_expo/static/js/web/_layout-7ff0a7a0b2781c4485324b333fad7e13.js","_expo/static/js/web/abdulbaset-mujawwad-ef7e56b5b89f385d6501ab1565c00de9.js","_expo/static/js/web/abdulbaset-murattal-36450dfffb3b4f9d0a907b9f817abb76.js","_expo/static/js/web/adjust-9142bb81a9012994818f7dc5f8a885e9.js","_expo/static/js/web/alafasy-7852f9651c81ceea403053640263aa6a.js","_expo/static/js/web/alerts-7dbfd8f93f3e77a82939da9273d96fcd.js","_expo/static/js/web/appearance-0f438446b2a0c66af603174eb4d0a7e2.js","_expo/static/js/web/asr-48874c95c5a700be33bdd1fc99a82149.js","_expo/static/js/web/backup-a8ea1ef03d6e858132fc90509ece14ab.js","_expo/static/js/web/calculation-2122b0746c87d33d71a0bdc4759d2cb4.js","_expo/static/js/web/calendar-4b9edc314af24d24057f6b55e5d810c5.js","_expo/static/js/web/cities-5430df95ae99c6153d4cf0a49cf6545b.js","_expo/static/js/web/city-f9403839c6293cbf92a6d1b510fd8a4b.js","_expo/static/js/web/date-8ef3d46d1ca1d160676d6f1d8d4c933d.js","_expo/static/js/web/downloads-f75cfe4a3e083d267adfad8b28a3433b.js","_expo/static/js/web/duas-21f333c44379356f162793521b50136b.js","_expo/static/js/web/entry-4fabdd6c64f4b2f96e76d213cf38efbe.js","_expo/static/js/web/fasting-43886e6166e45f368b0d1e10e8d71b27.js","_expo/static/js/web/hijri-31bb22d282545082916f6353f6a139cd.js","_expo/static/js/web/history-d2c17a1dfb52e36569d3e716f5de8bf7.js","_expo/static/js/web/index-1663c3e0d790ecadcc953227f59cef57.js","_expo/static/js/web/index-68fcbac91c849630627cb604af2d5aa0.js","_expo/static/js/web/index-74cd0345493c197706f3af6974cff7f3.js","_expo/static/js/web/index-9a7c31c691e14c654e24d95eaa0f1576.js","_expo/static/js/web/index-9e0214215f01c6a9e11f561f19137599.js","_expo/static/js/web/location-844c4257910d27fcccd7e4e549ccc312.js","_expo/static/js/web/make-up-0ce2c4233dc5476097a0439eb66b2079.js","_expo/static/js/web/minshawi-mujawwad-bacb712a438650d3a81e016b2e2188df.js","_expo/static/js/web/minshawi-murattal-68bddfc7b77cb35a6a82ee4aa437b60c.js","_expo/static/js/web/month-8b734a0ce9d777450ca56702943dd919.js","_expo/static/js/web/mosque-c98b3be83fcb87eb6dee325e999c58a9.js","_expo/static/js/web/own-c8e20db7960c899a519aaf9356c0dce2.js","_expo/static/js/web/picture-78372965cf101ffb0624240b3958469f.js","_expo/static/js/web/privacy-71fc239c010617b47d7ac32961467aea.js","_expo/static/js/web/qibla-5fefa295c2028ad3a8f2638d3fd812a4.js","_expo/static/js/web/quran-38c341b397dfe0e93219303f1b54c600.js","_expo/static/js/web/quran-8c907072e9e95b112fafad38cbe87c88.js","_expo/static/js/web/quran-ar-aea171952d729348109701ed8037e269.js","_expo/static/js/web/quran-ar-plain-2230a51557052817e64c9908b5f35b48.js","_expo/static/js/web/quran-ar-simple-ed4c2832b4f08d7f7f8970bf25a4e10a.js","_expo/static/js/web/quran-en-f786ca3cfad9656c56180aa8ea9589ad.js","_expo/static/js/web/read-81d6c699d3a902c79da4fc6f94236708.js","_expo/static/js/web/reading-9613fcdaf7b82e6e199545f39d6a5d33.js","_expo/static/js/web/reminder-4b206626777ef89b103cb5ed336d112b.js","_expo/static/js/web/rifai-3371d4ea462d8289f7e36be34a2b0e5d.js","_expo/static/js/web/share-49d60ce0a8878a94cc4174032711366d.js","_expo/static/js/web/shatri-adbeb969a2a8c8c0119549a5431161e2.js","_expo/static/js/web/shuraym-6278ed5609c9322d7a54141e707b5261.js","_expo/static/js/web/sources-2af437d20a2ed306a1b1f1f8c5614c41.js","_expo/static/js/web/sudais-9951fe4d19e2ac7233f63c8fdbcea856.js","_expo/static/js/web/tajweed-7f8c71aad7c949763263ce1036039d53.js","_expo/static/js/web/tasbih-7117d5c6c381525ad71972e320cc1f7d.js","_expo/static/js/web/tasbih-phrase-75b5b21482f1e39b058aaf6b57538b03.js","_expo/static/js/web/tasbih-sets-5099c7851ab18940abd9bd5676064f86.js","_expo/static/js/web/welcome-ccd8cc1db63489f310021a3076c04b8b.js","_expo/static/js/web/write-6a76dfb722fed12569060c656ce00870.js","_expo/static/js/web/zakat-4e49826fad295901188a26deab01d500.js","_expo/static/js/web/zakat-date-88b6ddf56047ae0243685af1348d7e9f.js","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@2x.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@3x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@2x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@3x.png","assets/node_modules/@expo-google-fonts/amiri-quran/400Regular/AmiriQuran_400Regular.f294ac0b92a74fed1018c06af36af076.ttf","assets/node_modules/@expo-google-fonts/amiri/400Regular/Amiri_400Regular.5801fed976868a25cb76c6969c7d46bd.ttf","assets/node_modules/@expo-google-fonts/material-symbols/400Regular/MaterialSymbols_400Regular.57df64aad91e951e770d006dcdcc701a.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","icon-180.png","icon-192.png","icon-512.png","manifest.json","page-d937e0e84de50e1a2c97d6eaded69a86.html"];
const PAGE = 'page-d937e0e84de50e1a2c97d6eaded69a86.html';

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
