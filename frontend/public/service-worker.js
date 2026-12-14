self.addEventListener('push', function (event) {
  let data = {}

  if (event.data) {
    data = event.data.json()
  }

  const title = data.title || 'ServeEase'
  const options = {
    body: data.body || 'You have a new notification.',
    icon: '/vite.svg',
    badge: '/vite.svg',
    data: {
      url: data.url || '/'
    }
  }

  event.waitUntil(
    self.registration.showNotification(title, options)
  )
})

self.addEventListener('notificationclick', function (event) {
  event.notification.close()

  event.waitUntil(
    clients.openWindow(event.notification.data.url || '/')
  )
})