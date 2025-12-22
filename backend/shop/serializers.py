from rest_framework import serializers
from .models import Category, Product, Order, OrderItem

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug']

class ProductSerializer(serializers.ModelSerializer):
    # Вкладываем сериализатор категории, чтобы видеть полную информацию, а не просто ID
    category = CategorySerializer(read_only=True)

    class Meta:
        model = Product
        fields = ['id', 'category', 'name', 'slug', 'description', 'price', 'stock', 'created_at', 'updated_at']


class OrderItemSerializer(serializers.ModelSerializer):
    # Цена будет браться из модели Product, а не из запроса,
    # поэтому это поле только для чтения.
    price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model = OrderItem
        # 'order' будет установлен автоматически при создании.
        # От клиента ожидаем 'product' (ID) и 'quantity'.
        fields = ['product', 'quantity', 'price']


class OrderSerializer(serializers.ModelSerializer):
    # Используем вложенный сериализатор для отображения и создания позиций заказа.
    items = OrderItemSerializer(many=True)

    class Meta:
        model = Order
        # Поля 'paid', 'created_at', 'updated_at' управляются сервером.
        fields = ['id', 'first_name', 'last_name', 'email', 'address', 'postal_code', 'city', 'created_at', 'paid', 'items']
        read_only_fields = ['id', 'created_at', 'paid', 'updated_at']

    def create(self, validated_data):
        items_data = validated_data.pop('items')
        order = Order.objects.create(**validated_data)
        for item_data in items_data:
            # Важно: берем цену из базы данных, а не из запроса, для безопасности.
            OrderItem.objects.create(order=order, product=item_data['product'],
                                     quantity=item_data['quantity'], price=item_data['product'].price)
        return order