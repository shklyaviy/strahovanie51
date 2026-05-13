import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { products } from "@/data/site";

export default function ServicesPage() {
  return (
    <div className="pb-12">
      <PageHero
        title="Услуги"
        subtitle="Сфокусированы на ключевых страховых продуктах и бережно проводим клиента от первого сообщения до готового полиса."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80"
      />
      <AnimatedSection className="mx-auto mt-10 w-full max-w-6xl px-6">
        <div className="grid gap-4 md:grid-cols-2">
          {products.map((item) => (
            <article key={item.slug} className="glass-card p-6">
              <div className="photo-wrap mb-4 aspect-[16/9] soft-border">
                <Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
              <h2 className="text-2xl font-semibold text-slate-900">{item.title}</h2>
              <p className="mt-3 text-sm text-slate-600">{item.subtitle}</p>
              <Link
                href={`/${item.slug}`}
                className="mt-4 inline-flex items-center gap-2 text-sm text-blue-700 hover:text-blue-800"
              >
                Перейти к странице услуги
                <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </AnimatedSection>
      <CtaBanner
        title="Нужен быстрый подбор?"
        text="Опишите вашу задачу в двух сообщениях, и мы вернемся с понятным сценарием действий."
      />
    </div>
  );
}
