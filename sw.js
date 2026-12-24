self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : {};
  event.waitUntil(
    self.registration.showNotification(data.title || 'ScoutX', {
      body: data.body || 'Có cập nhật mới trên sàn.',
      icon: 'icon-192.png'
    })
  );
});
