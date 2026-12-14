from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied

from accounts.models import User
from bookings.models import Booking
from .models import Review
from .serializers import ReviewSerializer


# Create Review API
class ReviewCreateView(generics.CreateAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        if self.request.user.role != User.Role.CUSTOMER:
            raise PermissionDenied(
                "Only customers can submit reviews."
            )

        booking = serializer.validated_data['booking']

        if booking.customer != self.request.user:
            raise PermissionDenied(
                "You can only review your own bookings."
            )

        if booking.status != Booking.Status.COMPLETED:
            raise PermissionDenied(
                "You can only review completed bookings."
            )

        if Review.objects.filter(booking=booking).exists():
            raise PermissionDenied(
                "You have already reviewed this booking."
            )

        serializer.save()


# List All Reviews
class ReviewListView(generics.ListAPIView):
    queryset = Review.objects.all().order_by('-created_at')
    serializer_class = ReviewSerializer