import api from './api/axios'

const VAPID_PUBLIC_KEY = 'BAbueJHtR9uZpCOpM5EoEYIOkpEFfYHrwtyUTX5Dt_OZXKkaPBYdlcA0wjm9HephtbFSEtXH2tieVJpB7ePVLZY'

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4)
  const base64 = (base64String + padding)
    .replace(/-/g, '+')
    .replace(/_/g, '/')

  const rawData = window.atob(base64)
  return Uint8Array.from(
    [...rawData].map(char => char.charCodeAt(0))
  )
}

export async function enableNotifications() {
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
    throw new Error('Your browser does not support push notifications.')
  }

  const permission = await Notification.requestPermission()

  if (permission !== 'granted') {
    throw new Error('Notification permission was not granted.')
  }

  const registration = await navigator.serviceWorker.register('/service-worker.js')

  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
  })

  const subscriptionData = subscription.toJSON()

  await api.post('notifications/subscribe/', {
    endpoint: subscriptionData.endpoint,
    p256dh: subscriptionData.keys.p256dh,
    auth: subscriptionData.keys.auth,
  })

  return 'Notifications enabled successfully!'
}