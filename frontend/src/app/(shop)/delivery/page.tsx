export default function DeliveryPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Доставка и оплата</h1>
      
      <div className="prose max-w-none text-gray-700">
        <h2 className="text-xl font-semibold mt-6 mb-3">Способы доставки</h2>
        <ul className="list-disc pl-5 mb-4">
          <li>Курьерская доставка по Москве и области.</li>
          <li>Доставка в пункты выдачи заказов (CDEK, Boxberry).</li>
          <li>Почта России.</li>
        </ul>

        <h2 className="text-xl font-semibold mt-6 mb-3">Стоимость доставки</h2>
        <p className="mb-4">
          Стоимость доставки рассчитывается индивидуально в зависимости от веса товара и региона доставки. При заказе от 5000 рублей доставка бесплатная.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-3">Способы оплаты</h2>
        <ul className="list-disc pl-5 mb-4">
          <li>Банковской картой на сайте (Visa, Mastercard, МИР).</li>
          <li>Наличными или картой при получении.</li>
        </ul>

        <h2 className="text-xl font-semibold mt-6 mb-3">Возврат товара</h2>
        <p className="mb-4">
          Вы можете вернуть товар надлежащего качества в течение 7 дней после получения, если сохранены его товарный вид, потребительские свойства, а также документ, подтверждающий факт и условия покупки указанного товара.
        </p>
      </div>
    </div>
  );
}