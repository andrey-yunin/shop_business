from rest_framework import serializers
from .models import Category, Product, Order, OrderItem, ProductImage
from django.contrib.auth.models import User
from django.core.mail import send_mail
from django.conf import settings

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug']

class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ['id', 'image']

class ProductSerializer(serializers.ModelSerializer):
    images = ProductImageSerializer(many=True, read_only=True)

    class Meta:
        model = Product
        # Важно: добавили поле 'slug'
        fields = ['id', 'category', 'name', 'slug', 'description', 'price', 'image', 'images', 'stock', 'created_at', 'updated_at']

class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['product', 'quantity']

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)

    class Meta:
        model = Order
        # Важно: добавили 'postal_code'
        fields = ['id', 'first_name', 'last_name', 'email', 'address', 'postal_code', 'city', 'items', 'created_at', 'paid', 'status']

    def create(self, validated_data):
        items_data = validated_data.pop('items')
        order = Order.objects.create(**validated_data)
        for item_data in items_data:
            OrderItem.objects.create(order=order, price=item_data['product'].price, **item_data)
        
        # Отправка email уведомления
        send_mail(
            subject=f'Заказ #{order.id} успешно создан',
            message=f'Здравствуйте, {order.first_name}!\n\nВаш заказ #{order.id} принят в обработку.\nСпасибо за покупку в DjangoShop!',
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[order.email],
            fail_silently=True,
        )
        return order

class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('username', 'email', 'password')

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user
