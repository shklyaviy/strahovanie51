import { ProductPageTemplate } from "@/components/product-page-template";

export default function MortgagePage() {
  return (
    <ProductPageTemplate
      title="Ипотечное страхование"
      subtitle="Подбираем программу под требования банка и сопровождаем процесс продления без лишних затрат."
      points={[
        "Сравнение подходящих решений под ваш банк",
        "Проверка соответствия условий кредитному договору",
        "Сопровождение продления с фокусом на экономию",
      ]}
      notes={[
        "Фокусируемся на обязательных параметрах, чтобы не усложнять процесс.",
        "Сверяем документы перед отправкой в банк.",
        "Помогаем сделать продление предсказуемым и быстрым.",
      ]}
      image="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=80"
    />
  );
}
