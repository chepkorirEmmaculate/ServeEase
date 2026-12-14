
from django.contrib import admin
from .models import Booking


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):

    list_display = (
        'customer',
        'service',
        'scheduled_date',
        'location',
        'status',
        'created_at',
    )

    list_filter = ('status', 'scheduled_date')

    search_fields = (
        'customer__username',
        'service__title',
        'location',
    )

    readonly_fields = ('created_at',)

