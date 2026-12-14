from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User, ProviderProfile


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (
        ('Additional Information', {
            'fields': ('role', 'phone_number', 'county', 'town'),
        }),
    )

    list_display = (
        'username',
        'email',
        'role',
        'phone_number',
        'county',
        'town',
        'is_staff',
    )


@admin.register(ProviderProfile)
class ProviderProfileAdmin(admin.ModelAdmin):
    list_display = (
        'business_name',
        'user',
        'location',
        'county',
        'town',
        'is_verified',
    )

    list_filter = ('is_verified', 'county')
    search_fields = ('business_name', 'location', 'county', 'town')