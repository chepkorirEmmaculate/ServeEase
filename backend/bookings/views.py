from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied

from accounts.models import User
from .models import Booking
from .serializers import BookingSerializer
from notifications.utils import send_push_notification


# Safely send notifications without interrupting booking operations
def notify_safely(user, title, body):
    try:
        send_push_notification(user, title, body)
    except Exception as error:
        print("Push notification failed:", error)


# Create Booking API
class BookingCreateView(generics.CreateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        if self.request.user.role != User.Role.CUSTOMER:
            raise PermissionDenied(
                "Only customers can create bookings."
            )

        service = serializer.validated_data['service']

        if not service.is_available:
            raise PermissionDenied(
                "This service is currently unavailable."
            )

        booking = serializer.save(customer=self.request.user)

        # Notify the service provider
        provider_user = booking.service.provider.user

        notify_safely(
            provider_user,
            "New Booking Received",
            f"{booking.customer.username} has booked your "
            f"{booking.service.title} service."
        )


# List Logged-in Customer's Bookings API
class CustomerBookingListView(generics.ListAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role != User.Role.CUSTOMER:
            raise PermissionDenied(
                "Only customers can view their bookings."
            )

        return Booking.objects.filter(
            customer=self.request.user
        ).order_by('-created_at')


# List Bookings for Logged-in Provider
class ProviderBookingListView(generics.ListAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role != User.Role.PROVIDER:
            raise PermissionDenied(
                "Only service providers can view bookings."
            )

        try:
            provider_profile = self.request.user.provider_profile
        except User.provider_profile.RelatedObjectDoesNotExist:
            raise PermissionDenied(
                "Please create your business profile first."
            )

        return Booking.objects.filter(
            service__provider=provider_profile
        ).order_by('-created_at')


# Update Booking Status API
class BookingStatusUpdateView(generics.UpdateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role != User.Role.PROVIDER:
            raise PermissionDenied(
                "Only service providers can update booking status."
            )

        try:
            provider_profile = self.request.user.provider_profile
        except User.provider_profile.RelatedObjectDoesNotExist:
            raise PermissionDenied(
                "Please create your business profile first."
            )

        return Booking.objects.filter(
            service__provider=provider_profile
        )

    def perform_update(self, serializer):
        booking = serializer.instance
        new_status = self.request.data.get('status')

        allowed_transitions = {
            Booking.Status.PENDING: [
                Booking.Status.ACCEPTED,
                Booking.Status.REJECTED
            ],
            Booking.Status.ACCEPTED: [
                Booking.Status.COMPLETED
            ]
        }

        if new_status not in allowed_transitions.get(booking.status, []):
            raise PermissionDenied(
                "This booking status change is not allowed."
            )

        serializer.save(status=new_status)

        # Notify the customer when booking is accepted or rejected
        if new_status == Booking.Status.ACCEPTED:
            notify_safely(
                booking.customer,
                "Booking Accepted",
                f"{booking.service.provider.business_name} "
                f"has accepted your booking for "
                f"{booking.service.title}."
            )

        elif new_status == Booking.Status.REJECTED:
            notify_safely(
                booking.customer,
                "Booking Rejected",
                f"{booking.service.provider.business_name} "
                f"could not accept your booking for "
                f"{booking.service.title}."
            )


# Cancel Customer Booking API
class CustomerBookingCancelView(generics.UpdateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role != User.Role.CUSTOMER:
            raise PermissionDenied(
                "Only customers can cancel bookings."
            )

        return Booking.objects.filter(
            customer=self.request.user
        )

    def perform_update(self, serializer):
        booking = self.get_object()

        if booking.status != Booking.Status.PENDING:
            raise PermissionDenied(
                "Only pending bookings can be cancelled."
            )

        serializer.save(status=Booking.Status.CANCELLED)