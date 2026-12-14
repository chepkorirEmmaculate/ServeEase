
from django.urls import path

from .views import (
    ServiceCategoryListView,
    ServiceListView,
    ServiceCreateView,
    ServiceUpdateView,
    ServiceDeleteView
)

urlpatterns = [
    path(
        'categories/',
        ServiceCategoryListView.as_view(),
        name='category-list'
    ),

    path(
        '',
        ServiceListView.as_view(),
        name='service-list'
    ),

    path(
        'create/',
        ServiceCreateView.as_view(),
        name='service-create'
    ),

    path(
        '<int:pk>/update/',
        ServiceUpdateView.as_view(),
        name='service-update'
    ),

    path(
        '<int:pk>/delete/',
        ServiceDeleteView.as_view(),
        name='service-delete'
    ),
]
