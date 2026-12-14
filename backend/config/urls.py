
from django.contrib import admin
from django.urls import path, include

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path('admin/', admin.site.urls),

    # Services API
    path('api/services/', include('services.urls')),

    # Accounts API
    path('api/accounts/', include('accounts.urls')),

    # Bookings API
    path('api/bookings/', include('bookings.urls')),

    # JWT Authentication
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    path('api/reviews/', include('reviews.urls')),

    path('api/notifications/', include('notifications.urls')),
]  
