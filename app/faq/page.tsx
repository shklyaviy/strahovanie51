import { AnimatedSection } from "@/components/animated-section";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { faqs } from "@/data/site";

export default function FaqPage() {
  return (
    <div className="pb-12">
      <PageHero
        title="FAQ"
        subtitle="Короткие ответы на частые вопросы, чтобы быстро сориентироваться перед обращением."
        image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80"
      />
      <AnimatedSection className="mx-auto mt-10 w-full max-w-6xl px-6">
        <div className="space-y-4">
          {faqs.map((faq) => (
            <article key={faq.q} className="glass-card p-5">
              <h2 className="text-lg font-semibold text-slate-900">{faq.q}</h2>
              <p className="mt-2 text-sm text-slate-600">{faq.a}</p>
            </article>
          ))}
        </div>
      </AnimatedSection>
      <CtaBanner title="Не нашли ответ?" text="Опишите вопрос в Telegram или МАКС, и мы ответим в удобном формате." />
    </div>
  );
}
