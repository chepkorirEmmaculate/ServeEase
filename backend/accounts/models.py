
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):

    class Role(models.TextChoices):
        CUSTOMER = 'CUSTOMER', 'Customer'
        PROVIDER = 'PROVIDER', 'Service Provider'

    role = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.CUSTOMER
    )

    phone_number = models.CharField(
        max_length=20,
        blank=True
    )

    # Customer location
    county = models.CharField(max_length=100, blank=True)
    town = models.CharField(max_length=100, blank=True)


class ProviderProfile(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='provider_profile'
    )

    business_name = models.CharField(max_length=150)
    description = models.TextField()

    # Retain the existing field for compatibility
    location = models.CharField(max_length=150)

    # New structured location fields
    county = models.CharField(max_length=100, blank=True)
    town = models.CharField(max_length=100, blank=True)

    is_verified = models.BooleanField(default=False)

    def __str__(self):
        return self.business_name
