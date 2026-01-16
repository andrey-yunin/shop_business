from django.core.management.base import BaseCommand
from shop.models import Category, Product


class Command(BaseCommand):
    help = "Наполняет базу данных тестовыми данными"

    def handle(self, *args, **kwargs):
        self.stdout.write("Очистка старых данных...")
        Product.objects.all().delete()
        Category.objects.all().delete()
        self.stdout.write(self.style.SUCCESS("Старые данные очищены."))

        self.stdout.write("Создание категорий...")
        # Корневые категории
        electronics = Category.objects.create(name="Электроника", slug="electronics")
        accessories = Category.objects.create(name="Аксессуары", slug="accessories")

        # Подкатегории Электроники
        cat_laptops = Category.objects.create(name="Ноутбуки", slug="laptops", parent=electronics)
        cat_smartphones = Category.objects.create(name="Смартфоны", slug="smartphones", parent=electronics)

        # Подкатегории Аксессуаров
        cat_peripherals = Category.objects.create(name="Периферия", slug="peripherals", parent=accessories)
        self.stdout.write(self.style.SUCCESS("Категории созданы."))

        self.stdout.write("Создание товаров...")
        products_to_create = [
            Product(category=cat_laptops, name="Мощный игровой ноутбук", slug="powerful-gaming-laptop", description="Отличный ноутбук для игр и работы.", price=1500.00, stock=10),
            Product(category=cat_laptops, name="Ультрабук для бизнеса", slug="business-ultrabook", description="Легкий и стильный ноутбук для деловых людей.", price=1200.50, stock=15),
            Product(category=cat_smartphones, name="Флагманский смартфон 2024", slug="flagship-smartphone-2024", description="Последняя модель с лучшей камерой.", price=999.99, stock=25),
            Product(category=cat_smartphones, name="Бюджетный смартфон", slug="budget-smartphone", description="Хорошее соотношение цены и качества.", price=250.00, stock=50),
            Product(category=cat_peripherals, name="Беспроводная мышь", slug="wireless-mouse", description="Эргономичная мышь для долгой работы.", price=49.90, stock=100),
            Product(category=cat_peripherals, name="Механическая клавиатура", slug="mechanical-keyboard", description="Клавиатура с RGB-подсветкой.", price=120.00, stock=30),
        ]
        Product.objects.bulk_create(products_to_create)
        self.stdout.write(self.style.SUCCESS("Товары созданы."))

        self.stdout.write(self.style.SUCCESS("База данных успешно наполнена тестовыми данными!"))
