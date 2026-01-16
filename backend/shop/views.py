from rest_framework import viewsets, generics, filters
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.permissions import AllowAny, IsAuthenticated
from .models import Category, Product, Order
from .serializers import CategorySerializer, ProductSerializer, OrderSerializer, UserRegistrationSerializer
from django.contrib.auth.models import User

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    lookup_field = 'slug'  # Ищем категории по слагу
    pagination_class = None

    def get_queryset(self):
        if self.action == 'list':
            return Category.objects.filter(parent__isnull=True)
        return Category.objects.all()

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    lookup_field = 'slug'  # Ищем товары по слагу
    filter_backends = [filters.SearchFilter, DjangoFilterBackend, filters.OrderingFilter]
    search_fields = ['name', 'description']
    # Убираем category__slug из автоматических фильтров, так как обрабатываем его вручную
    filterset_fields = [] 
    ordering_fields = ['price', 'created_at']
    ordering = ['-created_at']

    def get_queryset(self):
        queryset = Product.objects.all()
        
        # Кастомная фильтрация по категории с учетом вложенности
        category_slug = self.request.query_params.get('category__slug')
        if category_slug:
            try:
                category = Category.objects.get(slug=category_slug)
                # Собираем ID категории и всех её подкатегорий (рекурсивно)
                categories_ids = [category.id]
                # Используем очередь для обхода дерева (BFS)
                queue = [category]
                while queue:
                    current_cat = queue.pop(0)
                    children = current_cat.children.all()
                    for child in children:
                        categories_ids.append(child.id)
                        queue.append(child)
                
                queryset = queryset.filter(category__id__in=categories_ids)
            except Category.DoesNotExist:
                return Product.objects.none()
        
        return queryset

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
