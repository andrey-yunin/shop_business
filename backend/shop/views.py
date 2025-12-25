from rest_framework import viewsets, generics, filters
from rest_framework.permissions import AllowAny, IsAuthenticated
from .models import Category, Product, Order
from .serializers import CategorySerializer, ProductSerializer, OrderSerializer, UserRegistrationSerializer
from django.contrib.auth.models import User

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    lookup_field = 'slug'  # Ищем категории по слагу

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    lookup_field = 'slug'  # Ищем товары по слагу
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'description']

class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    pagination_class = None
    # Разрешаем создание всем (гостям), но просмотр списка может требовать логики
    
    def get_queryset(self):
        # Если пользователь авторизован, возвращаем только его заказы
        if self.request.user.is_authenticated:
            return Order.objects.filter(user=self.request.user)
        # Если не авторизован (гость), не показываем ничего (или можно реализовать логику по сессии)
        return Order.objects.none()

    def perform_create(self, serializer):
        # При создании заказа, если пользователь вошел, привязываем заказ к нему
        if self.request.user.is_authenticated:
            serializer.save(user=self.request.user)
        else:
            serializer.save()

class UserRegistrationView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserRegistrationSerializer
    permission_classes = [AllowAny]
