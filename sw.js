// Keeps the website on the device after the first visit, so it opens without a connection.
// scripts/build-sw.mjs fills in the values below for each build.
const CACHE = 'noorstead-d0db8f5bb5c2';
const FILES = ["_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","_expo/static/js/web/+not-found-5a0e0f675cada930fd2e639602c309e8.js","_expo/static/js/web/Turning-2f69924a72ebc2bb98e08c8bd1c25741.js","_expo/static/js/web/[id]-3645007dc5f7e7a6436a42ad163078eb.js","_expo/static/js/web/[id]-87118b5c8932ee51b24441da24bf4340.js","_expo/static/js/web/[n]-d445666020e3c8e8734ca37ea21802c5.js","_expo/static/js/web/[prayer]-7c09744e3c04c25796a9c056f67a9de2.js","_expo/static/js/web/[prayer]-b07a55daa29b8e97ec5ba3a825e6da90.js","_expo/static/js/web/__common-56f02a4b154f871bb90d8755d295f7f4.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-0f143673516a162db8ff624380857077.js","_expo/static/js/web/_layout-55766659b1e2ddc5096c3270c5cb085b.js","_expo/static/js/web/_layout-fec5018e7b08868a41ea90c689d95d0e.js","_expo/static/js/web/abdulbaset-mujawwad-a637b690cd0c3eed7de75a975d0ae882.js","_expo/static/js/web/abdulbaset-murattal-f381d62f04d1e323585afcc4d3f1ff58.js","_expo/static/js/web/adjust-9142bb81a9012994818f7dc5f8a885e9.js","_expo/static/js/web/alafasy-0028d9e001c37c0fcf57fb61db0ca775.js","_expo/static/js/web/alerts-7ceaa952448a4780aee2417caf991f7f.js","_expo/static/js/web/appearance-13973094c51248dbcc51c985c4069014.js","_expo/static/js/web/asr-f9411f684cd0897797a4c1101d5ac677.js","_expo/static/js/web/backup-488423f5792e9edbaf624b8b75783d60.js","_expo/static/js/web/calculation-2122b0746c87d33d71a0bdc4759d2cb4.js","_expo/static/js/web/calendar-c5a235c5dbd2db77eab591cb50d5f1eb.js","_expo/static/js/web/cities-385d96e46a6a06a01f2174c5c52615c8.js","_expo/static/js/web/city-f9403839c6293cbf92a6d1b510fd8a4b.js","_expo/static/js/web/date-554274c677ba46dd8f3a772494c9fd16.js","_expo/static/js/web/downloads-d1a3a7de438d91a8d9aafdb1f1224624.js","_expo/static/js/web/duas-21f333c44379356f162793521b50136b.js","_expo/static/js/web/entry-91462b808b4b707ac5d19ad6e1d7be08.js","_expo/static/js/web/fasting-d02d8b39ea6e3db7ada80a3791bf3151.js","_expo/static/js/web/hijri-31bb22d282545082916f6353f6a139cd.js","_expo/static/js/web/history-d2c17a1dfb52e36569d3e716f5de8bf7.js","_expo/static/js/web/index-7575362f9ef80f03be71458dcb90886f.js","_expo/static/js/web/index-9496c2c29c9a8d85c08baae2ea30d2c1.js","_expo/static/js/web/index-9a7c31c691e14c654e24d95eaa0f1576.js","_expo/static/js/web/index-9e0214215f01c6a9e11f561f19137599.js","_expo/static/js/web/index-aa5c1edfd795356dc11fc0d344f7e0e3.js","_expo/static/js/web/location-844c4257910d27fcccd7e4e549ccc312.js","_expo/static/js/web/make-up-0ce2c4233dc5476097a0439eb66b2079.js","_expo/static/js/web/minshawi-mujawwad-c59b5493ac8553cf1a5d6b3328ae3077.js","_expo/static/js/web/minshawi-murattal-20a5fb671b96fe50deaf82f89273d30e.js","_expo/static/js/web/month-327cb9d92d25e20f4e4b1e3c6bed6f6d.js","_expo/static/js/web/mosque-a6d776bcfe18d2f7da28026581a70642.js","_expo/static/js/web/own-e555577d834830b3c6240b62360796bf.js","_expo/static/js/web/picture-0ee4c539faa4e53057ef25b349d4831e.js","_expo/static/js/web/privacy-71fc239c010617b47d7ac32961467aea.js","_expo/static/js/web/qibla-5fefa295c2028ad3a8f2638d3fd812a4.js","_expo/static/js/web/quran-7f83294fb99bfe6ea11cedadfff88e9b.js","_expo/static/js/web/quran-ar-c6c72d49ec4dc8f5762260cf7b8fa995.js","_expo/static/js/web/quran-ar-plain-623a023bb86d07bb5523b5073bfc7486.js","_expo/static/js/web/quran-ar-simple-e208cb0591bdfbb6984f112a9af5c62e.js","_expo/static/js/web/quran-ca570755647e15db590bb68d6a5a6793.js","_expo/static/js/web/quran-en-c3f06ce96f82392aaf575bddb691d860.js","_expo/static/js/web/read-b44194095e662113cf1fe6f72581f58c.js","_expo/static/js/web/reading-ac3d5c7cb6a3e0aa4d5e61420cec3aff.js","_expo/static/js/web/reminder-cf21c52655c1888b90c80e8c27531f34.js","_expo/static/js/web/rifai-f7b95812c800039ab723fc4cfdc0696b.js","_expo/static/js/web/share-34741ec0d2878edebaa5a8eebd7a6673.js","_expo/static/js/web/shatri-9c968b86e3d5b4055495e46f7d925e13.js","_expo/static/js/web/shuraym-0a9daecc1faf4e9bffd9cbf358765087.js","_expo/static/js/web/sources-22c1e095d3c9f68f182f9e4acb84017e.js","_expo/static/js/web/sudais-fc7c4eed75be46ef4af0bcaa86415aea.js","_expo/static/js/web/tajweed-a7b56d920a23e3d629596aa3c82a9cfc.js","_expo/static/js/web/tasbih-c8384d711cfb2d78f5998790774d6a5b.js","_expo/static/js/web/tasbih-phrase-12f56c2317d4239c73360469497f556c.js","_expo/static/js/web/tasbih-sets-57c3713c8b79277750f721793ce9d7ea.js","_expo/static/js/web/welcome-d4be1833272dac5a409a4f780e8004d1.js","_expo/static/js/web/write-f7532051bfed2bded97508ac76afa898.js","_expo/static/js/web/zakat-a99bf6c16b4d8edd756796c64ee9537f.js","_expo/static/js/web/zakat-date-11a4a7998a4d5e8329508d7b2ecb5545.js","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@2x.png","assets/assets/tabs/palms-fill.f979476f7db60192b0f47e016a9fc14b@3x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@2x.png","assets/assets/tabs/palms.400dbd6030f6341810790ef3b451c632@3x.png","assets/node_modules/@expo-google-fonts/amiri-quran/400Regular/AmiriQuran_400Regular.f294ac0b92a74fed1018c06af36af076.ttf","assets/node_modules/@expo-google-fonts/amiri/400Regular/Amiri_400Regular.5801fed976868a25cb76c6969c7d46bd.ttf","assets/node_modules/@expo-google-fonts/material-symbols/400Regular/MaterialSymbols_400Regular.57df64aad91e951e770d006dcdcc701a.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","icon-180.png","icon-192.png","icon-512.png","manifest.json","page-4325839045f26ac9a491b4f14c0527e5.html"];
const LATER = ["_expo/static/js/web/translation-bn-40ec12cfca95e2692df682468e00741b.js","_expo/static/js/web/translation-es-7d77b63acb1921e1db7d9b408de434ff.js","_expo/static/js/web/translation-fa-ddb07c4eda64c7dc4aa9a2539979dd96.js","_expo/static/js/web/translation-fr-a129867a4abdeb9930205fa37f7c93f6.js","_expo/static/js/web/translation-hi-e7213e196c2db4370ac5982a5cef3c1e.js","_expo/static/js/web/translation-id-5f849c74da98be61506a171011afb5df.js","_expo/static/js/web/translation-notes-bn-c75a6ae5cc61305be03bf14bf0d8cb91.js","_expo/static/js/web/translation-notes-es-c0b52e8c201ce4b41f209804f5b7dab8.js","_expo/static/js/web/translation-notes-fr-715f42810da5253ed7b81ce9d12d175b.js","_expo/static/js/web/translation-notes-hi-ffe34e970fb67615f991c51ee4f630e5.js","_expo/static/js/web/translation-notes-id-85f18f5704a1ffc6b40f9a25277d4e6e.js","_expo/static/js/web/translation-notes-tr-3446e4c1c9dc832a51d67b7017bfa855.js","_expo/static/js/web/translation-notes-ur-7720b5d4e712df7ce1ba1158a82e902b.js","_expo/static/js/web/translation-tr-2aa52c56ff8c28e07cf64d227026cb3f.js","_expo/static/js/web/translation-ur-bced4e72ca264af3c199995de28ef9de.js"];
const PAGE = 'page-4325839045f26ac9a491b4f14c0527e5.html';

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
