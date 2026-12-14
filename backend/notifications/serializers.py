from rest_framework import serializers
from .models import PushSubscription


class PushSubscriptionSerializer(serializers.ModelSerializer):
    endpoint = serializers.URLField(
        max_length=1000,
        validators=[]
    )

    class Meta:
        model = PushSubscription
        fields = ['endpoint', 'p256dh', 'auth']