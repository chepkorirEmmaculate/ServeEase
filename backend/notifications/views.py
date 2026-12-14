from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .models import PushSubscription
from .serializers import PushSubscriptionSerializer


class SubscribeView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = PushSubscriptionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        PushSubscription.objects.update_or_create(
            endpoint=serializer.validated_data['endpoint'],
            defaults={
                'user': request.user,
                'p256dh': serializer.validated_data['p256dh'],
                'auth': serializer.validated_data['auth'],
            }
        )

        return Response(
            {'message': 'Notifications enabled successfully.'},
            status=status.HTTP_201_CREATED
        )


class UnsubscribeView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        endpoint = request.data.get('endpoint')

        PushSubscription.objects.filter(
            user=request.user,
            endpoint=endpoint
        ).delete()

        return Response({'message': 'Notifications disabled.'})