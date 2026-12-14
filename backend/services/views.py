
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.exceptions import PermissionDenied

from accounts.models import User, ProviderProfile
from .models import Service, ServiceCategory
from .serializers import ServiceSerializer, ServiceCategorySerializer


class ServiceCategoryListView(generics.ListAPIView):
    queryset = ServiceCategory.objects.all()
    serializer_class = ServiceCategorySerializer
    permission_classes = [AllowAny]


class ServiceListView(generics.ListAPIView):
    serializer_class = ServiceSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        user = self.request.user

        # Providers see their own services
        if user.is_authenticated and user.role == User.Role.PROVIDER:
            return Service.objects.filter(provider__user=user)

        # Customers and visitors see available services
        queryset = Service.objects.filter(is_available=True)

        county = self.request.query_params.get('county')
        town = self.request.query_params.get('town')

        if county and county.strip():
            queryset = queryset.filter(
                provider__county__iexact=county.strip()
            )

        if town and town.strip():
            queryset = queryset.filter(
                provider__town__icontains=town.strip()
            )

        return queryset


class ServiceCreateView(generics.CreateAPIView):
    serializer_class = ServiceSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        if self.request.user.role != User.Role.PROVIDER:
            raise PermissionDenied(
                "Only service providers can create services."
            )

        try:
            provider_profile = self.request.user.provider_profile
        except ProviderProfile.DoesNotExist:
            raise PermissionDenied(
                "Please create your business profile first."
            )

        serializer.save(provider=provider_profile)


class ServiceUpdateView(generics.UpdateAPIView):
    serializer_class = ServiceSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role != User.Role.PROVIDER:
            raise PermissionDenied(
                "Only service providers can update services."
            )

        return Service.objects.filter(
            provider=self.request.user.provider_profile
        )


class ServiceDeleteView(generics.DestroyAPIView):
    serializer_class = ServiceSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role != User.Role.PROVIDER:
            raise PermissionDenied(
                "Only service providers can delete services."
            )

        return Service.objects.filter(
            provider=self.request.user.provider_profile
        )
