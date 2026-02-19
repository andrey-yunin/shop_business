from django.core.management.base import BaseCommand
from django.utils.text import slugify
from shop.models import Category, Product

class Command(BaseCommand):
    help = 'Наполняет каталог категориями и товарами согласно бизнес-стратегии (Расходники, Крепеж)'

    def handle(self, *args, **kwargs):
        self.stdout.write('Инициализация бизнес-каталога...')

        # 1. Расходные материалы (Аварийный набор)
        consumables, _ = Category.objects.get_or_create(
            name='Расходные материалы',
            defaults={'slug': 'consumables'}
        )
        
        # Подкатегория: Уплотнения
        seals, _ = Category.objects.get_or_create(
            name='Уплотнительные материалы',
            slug='seals',
            parent=consumables
        )

        # Товары для аварийного набора
        products_data = [
            {
                'name': 'Лен сантехнический (коса 100г)',
                'category': seals,
                'price': 150.00,
                'stock': 50,
                'description': 'Натуральный лен для герметизации резьбовых соединений. Необходим для любого ремонта сантехники.'
            },
            {
                'name': 'Паста уплотнительная (тюбик 75г)',
                'category': seals,
                'price': 350.00,
                'stock': 30,
                'description': 'Паста для использования со льном. Обеспечивает надежность и защиту от коррозии.'
            },
            {
                'name': 'Набор прокладок (сантехнический)',
                'category': seals,
                'price': 120.00,
                'stock': 100,
                'description': 'Набор самых ходовых прокладок (1/2", 3/4") из резины и паронита.'
            }
        ]

        # 2. Специализированный крепеж
        fasteners, _ = Category.objects.get_or_create(
            name='Крепеж',
            defaults={'slug': 'fasteners'}
        )
        
        anchors, _ = Category.objects.get_or_create(
            name='Анкеры',
            slug='anchors',
            parent=fasteners
        )

        products_data.append({
            'name': 'Анкерный болт 10x100 мм',
            'category': anchors,
            'price': 45.00,
            'stock': 200,
            'description': 'Для надежного крепления тяжелых конструкций (бойлеров, радиаторов) к бетону.'
        })

        # Создание товаров
        for p_data in products_data:
            product, created = Product.objects.get_or_create(
                name=p_data['name'],
                defaults={
                    'slug': slugify(p_data['name'], allow_unicode=True),
                    'category': p_data['category'],
                    'price': p_data['price'],
                    'stock': p_data['stock'],
                    'description': p_data['description']
                }
            )
            if created:
                self.stdout.write(f'Создан товар: {product.name}')
            else:
                self.stdout.write(f'Товар уже существует: {product.name}')

        self.stdout.write(self.style.SUCCESS('Каталог успешно обновлен под бизнес-стратегию!'))