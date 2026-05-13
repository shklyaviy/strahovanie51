import { ProductPageTemplate } from "@/components/product-page-template";

export default function KaskoPage() {
  return (
    <ProductPageTemplate
      title="КАСКО"
      subtitle="Соберем программу защиты авто под ваш стиль вождения, бюджет и требования банка или дилера."
      points={[
        "Подбор покрытий с учетом ключевых рисков",
        "Понятное объяснение франшизы и ограничений",
        "Сопровождение согласования с финансовыми организациями",
      ]}
      notes={[
        "Показываем разницу между тарифами человеческим языком.",
        "Помогаем не переплачивать за неактуальные опции.",
        "Остаемся на связи, если требуется корректировка условий.",
      ]}
      image="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=80"
    />
  );
}
