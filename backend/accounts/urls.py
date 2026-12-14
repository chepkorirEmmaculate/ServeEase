
from django.urls import path

from .views import (
    RegisterView,
    UserDetailView,
    ProviderProfileCreateView,
    ProviderProfileDetailView,
    ProviderProfileUpdateView
)

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),

    path('me/', UserDetailView.as_view(), name='user-detail'),

    path(
        'provider-profile/',
        ProviderProfileCreateView.as_view(),
        name='provider-profile-create'
    ),

    path(
        'provider-profile/me/',
        ProviderProfileDetailView.as_view(),
        name='provider-profile-detail'
    ),

    path(
    'provider-profile/update/',
    ProviderProfileUpdateView.as_view(),
    name='provider-profile-update'
),
]
