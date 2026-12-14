from rest_framework import generics
from django.shortcuts import get_object_or_404
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.exceptions import PermissionDenied

from .models import User, ProviderProfile
from .serializers import (
    RegisterSerializer,
    UserSerializer,
    ProviderProfileSerializer
)


# User Registration API
class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


# Retrieve Logged-in User Details API
class UserDetailView(generics.RetrieveAPIView):
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user


# Create Provider Business Profile API
class ProviderProfileCreateView(generics.CreateAPIView):
    serializer_class = ProviderProfileSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        # Check whether the logged-in user is a provider
        if self.request.user.role != User.Role.PROVIDER:
            raise PermissionDenied(
                "Only service providers can create business profiles."
            )

        # Check whether the provider already has a profile
        if hasattr(self.request.user, 'provider_profile'):
            raise PermissionDenied(
                "You already have a business profile."
            )

        # Save the profile and link it to the logged-in provider
        serializer.save(user=self.request.user)
  

# Retrieve Logged-in Provider Business Profile API
class ProviderProfileDetailView(generics.RetrieveAPIView):
    serializer_class = ProviderProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        if self.request.user.role != User.Role.PROVIDER:
            raise PermissionDenied(
                "Only service providers can access business profiles."
            )

        return get_object_or_404(
            ProviderProfile,
            user=self.request.user
        )



# Update Logged-in Provider Business Profile API
class ProviderProfileUpdateView(generics.UpdateAPIView):
    serializer_class = ProviderProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        if self.request.user.role != User.Role.PROVIDER:
            raise PermissionDenied(
                "Only service providers can update business profiles."
            )

        return get_object_or_404(
            ProviderProfile,
            user=self.request.user
        )
