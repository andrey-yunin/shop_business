from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APIClient
from rest_framework import status

class ShopAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_products_list(self):
        """
        Проверка доступности списка товаров.
        """
        url = reverse('product-list')  # Убедитесь, что в urls.py router генерирует это имя
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)