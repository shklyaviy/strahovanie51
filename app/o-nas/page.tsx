import { AnimatedSection } from "@/components/animated-section";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { company } from "@/data/site";

export default function AboutPage() {
  return (
    <div className="pb-12">
      <PageHero
        title="О нас"
        subtitle="Страховой сервис с современным подходом: меньше сложных формулировок, больше понятных шагов и прозрачной коммуникации."
        image="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=80"
      />
      <AnimatedSection className="mx-auto mt-10 w-full max-w-6xl px-6">
        <div className="grid gap-4 md:grid-cols-3">
          <article className="glass-card p-5">
            <p className="text-sm font-semibold text-blue-700">Фокус</p>
            <p className="mt-2 text-sm text-slate-600">Работаем с приоритетными направлениями, где важны скорость и точность.</p>
          </article>
          <article className="glass-card p-5">
            <p className="text-sm font-semibold text-blue-700">Коммуникация</p>
            <p className="mt-2 text-sm text-slate-600">Клиент выбирает удобный канал: сайт, Telegram, МАКС или VK.</p>
          </article>
          <article className="glass-card p-5">
            <p className="text-sm font-semibold text-blue-700">Сопровождение</p>
            <p className="mt-2 text-sm text-slate-600">Помогаем не только оформить полис, но и вести его в течение срока действия.</p>
          </article>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto mt-6 w-full max-w-6xl px-6">
        <article className="glass-card p-6">
          <h2 className="text-2xl font-semibold text-slate-900">Где смотреть обновления</h2>
          <p className="mt-3 text-sm text-slate-600">
            Актуальные публикации и новости проекта доступны в сообществе VK:
            {" "}
            <a href={company.vk} className="text-blue-700 hover:text-blue-800" target="_blank" rel="noreferrer">
              {company.vk}
            </a>
            .
          </p>
        </article>
      </AnimatedSection>

      <CtaBanner
        title="Хотите начать с консультации?"
        text="Напишите в удобный мессенджер, и мы подскажем оптимальный путь оформления в вашем случае."
      />
    </div>
  );
}
