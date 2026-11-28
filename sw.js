// موقع «زاد المسلم» انتقل إلى مستودع مستقل: https://abdelrahmanfikry.github.io/zad-almuslim/
// هذا الملف يزيل عامل الخدمة الذي سُجّل هنا مؤقتًا، حتى يعود هذا الموقع كما كان.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  try {
    for (const k of await caches.keys()) {
      if (!k.startsWith('zad-shell')) continue;
      const c = await caches.open(k);
      for (const r of await c.keys()) { if (new URL(r.url).pathname.startsWith('/HOLY_QURAN/')) await c.delete(r); }
    }
  } catch (err) {}
  await self.registration.unregister();
  const cs = await self.clients.matchAll({type: 'window'});
  cs.forEach(c => { try { c.navigate(c.url); } catch (err) {} });
})()));
