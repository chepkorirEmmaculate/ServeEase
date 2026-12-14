
from rest_framework import serializers
from .models import Booking


class BookingSerializer(serializers.ModelSerializer):
    service_name = serializers.CharField(
        source='service.title',
        read_only=True
    )
    service_description = serializers.CharField(
        source='service.description',
        read_only=True
    )
    service_price = serializers.DecimalField(
        source='service.price',
        max_digits=10,
        decimal_places=2,
        read_only=True
    )

    provider_name = serializers.CharField(
        source='service.provider.business_name',
        read_only=True
    )
    
    provider_personal_name = serializers.CharField(
    source='service.provider.user.username',
    read_only=True
    )

    provider_phone = serializers.CharField(
        source='service.provider.user.phone_number',
        read_only=True
    )

    customer_name = serializers.CharField(
        source='customer.username',
        read_only=True
    )
    customer_phone = serializers.CharField(
        source='customer.phone_number',
        read_only=True
    )

    class Meta:
        model = Booking
        fields = '__all__'
        read_only_fields = [
            'id',
            'customer',
            'status',
            'created_at'
        ]
