from django.contrib import admin
from .models import Category, Product, Order, OrderItem, ProductImage

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug']
    prepopulated_fields = {'slug': ('name',)}

class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 3

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'price', 'stock', 'created_at']
    list_filter = ['category', 'created_at']
    list_editable = ['price', 'stock']
    prepopulated_fields = {'slug': ('name',)}
    fieldsets = (
        ('Основная информация', {
            'fields': ('category', 'name', 'slug', 'description')
        }),
        ('Изображения', {
            'fields': ('image',)
        }),
        ('Цены и наличие', {
            'fields': ('price', 'stock')
        }),
    )
    inlines = [ProductImageInline]

class OrderItemInline(admin.TabularInline):
    model = OrderItem
    raw_id_fields = ['product']

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    # Добавляем 'status' в список отображаемых полей
    list_display = ['id', 'user', 'first_name', 'last_name', 'email', 'paid', 'status', 'created_at']
    list_filter = ['paid', 'status', 'created_at']
    # Позволяем менять статус прямо из списка заказов
    list_editable = ['paid', 'status']
    inlines = [OrderItemInline]
