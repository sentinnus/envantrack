// Geliştirme ortamında eski/önbellekte kalmış servis çalışanlarını temizler.
// Üretim derlemesinde VitePWA tarafından oluşturulan sw.js bunun yerini alır.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', async () => {
  try {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => caches.delete(key)));
  } catch (error) {
    // yoksay
  }
  await self.registration.unregister();
  const clients = await self.clients.matchAll({ type: 'window' });
  clients.forEach((client) => {
    if ('navigate' in client) client.navigate(client.url);
  });
});
