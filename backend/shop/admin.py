from django.contrib import admin
from .models import Category, Product, Order, OrderItem


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug']
    prepopulated_fields = {'slug': ('name',)}

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    """Настройки для модели Product в административной панели."""
    list_display = ('id', 'name', 'category', 'price', 'stock', 'created_at', 'updated_at')
    search_fields = ('name', 'description')
    list_filter = ('category', 'created_at', 'updated_at')
    readonly_fields = ('created_at', 'updated_at')

    # Если у вашей модели Product есть поле 'slug' для URL,
    # раскомментируйте следующую строку, чтобы оно заполнялось автоматически.
    prepopulated_fields = {'slug': ('name',)}


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0  # Убираем пустые строки для добавления новых товаров


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ['id', 'first_name', 'last_name', 'email',
                    'address', 'postal_code', 'city', 'paid',
                    'created_at', 'get_total_cost']
    list_filter = ['paid', 'created_at', 'updated_at']
    inlines = [OrderItemInline]
    readonly_fields = ['get_total_cost', 'created_at', 'updated_at']  # Поля только для чтения
    fieldsets = [
        ('Покупатель', {'fields': ['first_name', 'last_name', 'email']}),
        ('Доставка', {'fields': ['address', 'postal_code', 'city']}),
        ('Заказ', {'fields': ['paid', 'created_at', 'updated_at', 'get_total_cost']}),
    ]

    def get_total_cost(self, obj):
        return sum(item.price * item.quantity for item in obj.items.all())
    get_total_cost.short_description = 'Общая стоимость'
