
from rest_framework import serializers
from .models import User, ProviderProfile


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'email',
            'role',
            'phone_number',
            'county',
            'town'
        ]


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'email',
            'password',
            'role',
            'phone_number',
            'county',
            'town'
        ]

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user


class ProviderProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProviderProfile
        fields = [
            'id',
            'user',
            'business_name',
            'description',
            'location',
            'county',
            'town',
            'is_verified'
        ]
        read_only_fields = ['id', 'user', 'is_verified']
