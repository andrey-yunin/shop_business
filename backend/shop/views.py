from rest_framework import viewsets
from .models import Category, Product, Order
from .serializers import CategorySerializer, ProductSerializer, OrderSerializer

class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint для просмотра категорий.
    """
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    lookup_field = 'slug'

class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint для просмотра товаров.
    """
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    lookup_field = 'slug'

class OrderViewSet(viewsets.ModelViewSet):
    """
    API endpoint для создания и просмотра заказов.
    - `POST`: создание нового заказа.
    - `GET`: список всех заказов.
    - `GET /api/orders/{id}/`: просмотр конкретного заказа.
    """
    queryset = Order.objects.all().order_by('-created_at')
    serializer_class = OrderSerializer
