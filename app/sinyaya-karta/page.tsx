import { ProductPageTemplate } from "@/components/product-page-template";

export default function BlueCardPage() {
  return (
    <ProductPageTemplate
      title="Синяя карта"
      subtitle="Подготовим страховой полис для зарубежной поездки на авто с учетом маршрута и сроков."
      points={[
        "Выбор подходящего формата под страну поездки",
        "Проверка комплекта документов перед выездом",
        "Поддержка по организационным вопросам до поездки",
      ]}
      notes={[
        "Снижаем риск задержек на границе из-за неточностей в документах.",
        "Заранее уточняем особенности оформления под вашу ситуацию.",
        "Помогаем уложиться в срок, даже если запрос срочный.",
      ]}
      image="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1400&q=80"
    />
  );
}
