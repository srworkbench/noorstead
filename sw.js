// Keeps the website on the device after the first visit, so it opens without a connection.
// scripts/build-sw.mjs fills in the values below for each build.
const CACHE = 'noorstead-8077a2185635';
const FILES = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-5a0e0f675cada930fd2e639602c309e8.js","_expo/static/js/web/Turning-2f69924a72ebc2bb98e08c8bd1c25741.js","_expo/static/js/web/[id]-3d0e2450940a9f03d2e65478a3b507bf.js","_expo/static/js/web/[id]-4b2598f3768c2a03db6b00b296c6921e.js","_expo/static/js/web/[n]-19996cb75f835f00551c7a5bd5ae01d9.js","_expo/static/js/web/[prayer]-467096869c0f729443e5710bdd0c041a.js","_expo/static/js/web/[prayer]-b07289f3c4704ac8c3f806b3beea7dfa.js","_expo/static/js/web/__common-3f8b58a87ed695e5f1cf0d5835188f21.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-0f143673516a162db8ff624380857077.js","_expo/static/js/web/_layout-2cea0f746a889af7bdb5cffc5f0d22a9.js","_expo/static/js/web/_layout-699d6c236d65bf5e2966653f40dd8e79.js","_expo/static/js/web/abdulbaset-mujawwad-af64544df4b7aa88862b46113a769ac4.js","_expo/static/js/web/abdulbaset-murattal-1eb5c035291b1c1dbc9cd13d96806768.js","_expo/static/js/web/adjust-9142bb81a9012994818f7dc5f8a885e9.js","_expo/static/js/web/alafasy-e95dd3786ee6cb9cff0c0ec771c87ec6.js","_expo/static/js/web/alerts-7dbfd8f93f3e77a82939da9273d96fcd.js","_expo/static/js/web/appearance-0f438446b2a0c66af603174eb4d0a7e2.js","_expo/static/js/web/asr-48874c95c5a700be33bdd1fc99a82149.js","_expo/static/js/web/backup-71eea81e14a31e6958f0c6fafb31e677.js","_expo/static/js/web/calculation-d57e2e5126de50cfbb252c2facc0c8ea.js","_expo/static/js/web/calendar-4b9edc314af24d24057f6b55e5d810c5.js","_expo/static/js/web/cities-b221324bd24b0dc9873cb15bb4b89d69.js","_expo/static/js/web/city-f9403839c6293cbf92a6d1b510fd8a4b.js","_expo/static/js/web/date-8ef3d46d1ca1d160676d6f1d8d4c933d.js","_expo/static/js/web/downloads-6c5afb6dd49576750806235997fd3333.js","_expo/static/js/web/duas-21f333c44379356f162793521b50136b.js","_expo/static/js/web/entry-eb181687ffa415017e9d27b925eecb88.js","_expo/static/js/web/fasting-c627744ece47e6f5b47f737d8a00bf4f.js","_expo/static/js/web/hijri-31bb22d282545082916f6353f6a139cd.js","_expo/static/js/web/history-cb8cf084e292ab64be02a20f3b54c76a.js","_expo/static/js/web/index-439e790cfb598fd16bcd19477c65ca64.js","_expo/static/js/web/index-74cd0345493c197706f3af6974cff7f3.js","_expo/static/js/web/index-9a7c31c691e14c654e24d95eaa0f1576.js","_expo/static/js/web/index-9e0214215f01c6a9e11f561f19137599.js","_expo/static/js/web/index-d89c05de1f64c86beaddfa424c17bb12.js","_expo/static/js/web/location-844c4257910d27fcccd7e4e549ccc312.js","_expo/static/js/web/make-up-0ce2c4233dc5476097a0439eb66b2079.js","_expo/static/js/web/minshawi-mujawwad-71011065bbb5a703bd29cfa8498919a7.js","_expo/static/js/web/minshawi-murattal-dd408a696888fb9d675512f2770d2d1d.js","_expo/static/js/web/month-ab217fac28d4979bf8da154843ac37ee.js","_expo/static/js/web/mosque-a3cf4ee1a8772fcfbef1b92479f1ace1.js","_expo/static/js/web/own-c8e20db7960c899a519aaf9356c0dce2.js","_expo/static/js/web/picture-1d7583302e4a3ec87ba8c47ef45a087b.js","_expo/static/js/web/privacy-71fc239c010617b47d7ac32961467aea.js","_expo/static/js/web/qibla-5fefa295c2028ad3a8f2638d3fd812a4.js","_expo/static/js/web/quran-3ef98b50e67d4641a5f1dcaa933cf1b2.js","_expo/static/js/web/quran-ar-279b7742b1b6aa2db09749567c320004.js","_expo/static/js/web/quran-ar-plain-6ea8f9469a420c609d40dcaee3231053.js","_expo/static/js/web/quran-ar-simple-9b9e010cd85adb48899d1b16fe46e8f4.js","_expo/static/js/web/quran-c4d42a439b34b7aae2180883c780fca3.js","_expo/static/js/web/quran-en-e3dd5256eb7866c9c21c999390f6152d.js","_expo/static/js/web/read-9053504977a045fd322f0a1c716c70e2.js","_expo/static/js/web/reading-4f3017f2d0154527b9df467bf2c5b98b.js","_expo/static/js/web/reminder-4b206626777ef89b103cb5ed336d112b.js","_expo/static/js/web/rifai-36ca1656c6f0abb468ac4590f774f50e.js","_expo/static/js/web/share-7648fb1f3664061a22e7b1e15f6db67e.js","_expo/static/js/web/shatri-69cc7338931be2c5850da169a3bea80b.js","_expo/static/js/web/shuraym-d1a18902783d63954183c5e304d65200.js","_expo/static/js/web/similar-fb23843c75c22c22cdd2877092921c5b.js","_expo/static/js/web/sources-f934f5eea09051d8f95dfaa57dee9dd1.js","_expo/static/js/web/sudais-72b65c16c54fe6b05ebe605a7203fc86.js","_expo/static/js/web/tajweed-73827708a222ca57d06588fd49da0280.js","_expo/static/js/web/tasbih-290bc05b1330072e63aa62d407b71a84.js","_expo/static/js/web/tasbih-phrase-1a8b212e0e516c00ae6f097106fa72b0.js","_expo/static/js/web/tasbih-sets-beeff62347305790aa7afe5209a82705.js","_expo/static/js/web/welcome-a24d83957595ece70b999d81870fd745.js","_expo/static/js/web/write-f86752be935a8c666a40af1a0b22b32c.js","_expo/static/js/web/zakat-date-f999f749a03eb7ff35e310c40b885a9a.js","_expo/static/js/web/zakat-ef7f05e1197a76fe71598a616585bdfd.js","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@2x.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@3x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@2x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@3x.png","assets/node_modules/@expo-google-fonts/amiri-quran/400Regular/AmiriQuran_400Regular.f294ac0b92a74fed1018c06af36af076.ttf","assets/node_modules/@expo-google-fonts/amiri/400Regular/Amiri_400Regular.5801fed976868a25cb76c6969c7d46bd.ttf","assets/node_modules/@expo-google-fonts/material-symbols/400Regular/MaterialSymbols_400Regular.57df64aad91e951e770d006dcdcc701a.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","icon-180.png","icon-192.png","icon-512.png","manifest.json","page-ca765011425a0a576d85864fd7d60b24.html"];
const LATER = ["_expo/static/js/web/translation-bn-3f52570c8f19417662ea677953b92126.js","_expo/static/js/web/translation-es-14d5c2b77e3f600630e95ceead4f9a18.js","_expo/static/js/web/translation-fa-80ef9602aba131d5cc3dd716f13f8d0e.js","_expo/static/js/web/translation-fr-f4e61cc6bdab6e94500e8d23b13c3d97.js","_expo/static/js/web/translation-hi-ad9a427bec18a550b4fe53b3002b5871.js","_expo/static/js/web/translation-id-7b6093321e4f9dd9f9dabc83b9d5633e.js","_expo/static/js/web/translation-notes-bn-c11108a2934fcd89255e827ebc2206fa.js","_expo/static/js/web/translation-notes-es-4bb45cbbff27a410552d60fa3335e055.js","_expo/static/js/web/translation-notes-fr-53bdc1c5c5902bffa3d5976903d3888f.js","_expo/static/js/web/translation-notes-hi-b42b1dc183453b4c39c992be4959a7e8.js","_expo/static/js/web/translation-notes-id-fe52d949abb9b91dd534f417017ec6e2.js","_expo/static/js/web/translation-notes-tr-c520dd6519f1e3d71c73dcf0da47be1c.js","_expo/static/js/web/translation-notes-ur-c8fa9c7536563ef3b71a5208b8fdce61.js","_expo/static/js/web/translation-tr-8b473cc78bbcb3ec938b97033a8c55c8.js","_expo/static/js/web/translation-ur-e519a6768c5c491f69e85660df1d63ac.js"];
const PAGE = 'page-ca765011425a0a576d85864fd7d60b24.html';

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
