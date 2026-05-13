import { MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { PageHero } from "@/components/page-hero";
import { company } from "@/data/site";

export default function ContactsPage() {
  return (
    <div className="pb-12">
      <PageHero
        title="Контакты"
        subtitle="Свяжитесь с нами удобным способом. Мы ориентируемся на быстрый ответ и понятные дальнейшие шаги."
        image="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80"
      />
      <AnimatedSection className="mx-auto mt-10 w-full max-w-6xl px-6">
        <div className="grid gap-4 md:grid-cols-3">
          <a href={`tel:${company.phone}`} className="glass-card p-6">
            <Phone className="text-blue-700" size={18} />
            <h2 className="mt-3 text-lg font-semibold text-slate-900">Телефон</h2>
            <p className="mt-2 text-sm text-slate-600">{company.phone}</p>
          </a>
          <a href={company.telegram} target="_blank" rel="noreferrer" className="glass-card p-6">
            <MessageCircle className="text-blue-700" size={18} />
            <h2 className="mt-3 text-lg font-semibold text-slate-900">Telegram</h2>
            <p className="mt-2 text-sm text-slate-600">Написать и получить быстрый ответ</p>
          </a>
          <a href={company.maxChat} target="_blank" rel="noreferrer" className="glass-card p-6">
            <ShieldCheck className="text-blue-700" size={18} />
            <h2 className="mt-3 text-lg font-semibold text-slate-900">МАКС</h2>
            <p className="mt-2 text-sm text-slate-600">Перейти в канал страхового обращения</p>
          </a>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto mt-6 w-full max-w-6xl px-6" delay={0.1}>
        <article className="glass-card p-6">
          <h2 className="text-2xl font-semibold text-slate-900">VK-сообщество</h2>
          <p className="mt-3 text-sm text-slate-600">
            Для новостей и дополнительного контента используйте группу
            {" "}
            <a href={company.vk} className="text-blue-700 hover:text-blue-800" target="_blank" rel="noreferrer">
              {company.vk}
            </a>
            .
          </p>
        </article>
      </AnimatedSection>
    </div>
  );
}
