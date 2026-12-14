
from django.urls import path

from .views import (
    BookingCreateView,
    CustomerBookingListView,
    ProviderBookingListView,
    BookingStatusUpdateView,
    CustomerBookingCancelView
)

urlpatterns = [
    path(
        'create/',
        BookingCreateView.as_view(),
        name='booking-create'
    ),

    path(
        'my-bookings/',
        CustomerBookingListView.as_view(),
        name='customer-bookings'
    ),

    path(
        'provider-bookings/',
        ProviderBookingListView.as_view(),
        name='provider-bookings'
    ),

    path(
        '<int:pk>/update-status/',
        BookingStatusUpdateView.as_view(),
        name='booking-status-update'
    ),

    path(
        '<int:pk>/cancel/',
        CustomerBookingCancelView.as_view(),
        name='booking-cancel'
    ),
]
