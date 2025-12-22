from django.contrib import admin
from .models import Category, Product


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug']
    prepopulated_fields = {'slug': ('name',)}

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    """Настройки для модели Product в административной панели."""
    list_display = ('name', 'category', 'price', 'stock', 'created_at', 'updated_at')
    search_fields = ('name', 'description')
    list_filter = ('category', 'created_at', 'updated_at')
    readonly_fields = ('created_at', 'updated_at')

    # Если у вашей модели Product есть поле 'slug' для URL,
    # раскомментируйте следующую строку, чтобы оно заполнялось автоматически.
    prepopulated_fields = {'slug': ('name',)}
