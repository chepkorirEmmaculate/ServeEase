import json

from django.conf import settings
from pywebpush import webpush, WebPushException

from .models import PushSubscription


def send_push_notification(user, title, body, url='/'):
    subscriptions = PushSubscription.objects.filter(user=user)

    for subscription in subscriptions:
        subscription_info = {
            'endpoint': subscription.endpoint,
            'keys': {
                'p256dh': subscription.p256dh,
                'auth': subscription.auth,
            }
        }

        try:
            webpush(
                subscription_info=subscription_info,
                data=json.dumps({
                    'title': title,
                    'body': body,
                    'url': url,
                }),
                vapid_private_key=str(settings.VAPID_PRIVATE_KEY_PATH),
                vapid_claims={
                    'sub': settings.VAPID_ADMIN_EMAIL
                }
            )

        except WebPushException as error:
            if error.response and error.response.status_code in [404, 410]:
                subscription.delete()