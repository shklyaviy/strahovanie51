"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Car, HandCoins, Home as HomeIcon, Plane, Sparkles } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { ClientJourney } from "@/components/client-journey";
import { CtaBanner } from "@/components/cta-banner";
import { Hero3DScene } from "@/components/hero-3d-scene";
import { ProductCard } from "@/components/product-card";
import { company, products } from "@/data/site";

export default function Home() {
  return (
    <div className="pb-14">
      <section className="mx-auto grid w-full max-w-6xl gap-10 overflow-visible px-6 pt-14 md:grid-cols-[0.85fr_1.15fr] md:items-center">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-slate-900 md:text-6xl">
            <span className="bg-gradient-to-r from-indigo-700 via-blue-700 to-sky-600 bg-clip-text text-transparent">
              Страхование без лишней бюрократии и переплат
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
            За 15 минут подготовим понятную подборку решений с прозрачной стоимостью и объясним, какой вариант лучше
            именно в вашей ситуации.
          </p>

          <div className="mt-7 glass-card max-w-xl p-5">
            <h2 className="text-xl font-semibold text-slate-900">
              За 15 минут дадим подборку вариантов и понятный план оформления
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>ОСАГО, КАСКО, Синяя карта и ипотечное страхование в одном окне.</li>
              <li>Объясняем разницу по цене и условиям без сложных терминов.</li>
              <li>Проводим от первого сообщения до готового полиса и продления.</li>
            </ul>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={company.telegram} target="_blank" rel="noreferrer" className="btn-primary text-center">
              Написать в Telegram
            </a>
            <a href={company.maxChat} target="_blank" rel="noreferrer" className="btn-secondary text-center">
              Написать в МАКС
            </a>
            <Link href="/uslugi" className="btn-secondary inline-flex items-center justify-center gap-2 text-center">
              Все услуги
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
        <motion.div className="overflow-visible" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08 }}>
          <Hero3DScene />
        </motion.div>
      </section>

      <AnimatedSection className="mx-auto mt-16 w-full max-w-6xl px-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="section-title">Приоритетные направления</h2>
          <Link href="/uslugi" className="text-sm text-blue-700 hover:text-blue-800">
            Все услуги
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {products.map((item) => (
            <ProductCard key={item.slug} item={item} />
          ))}
        </div>
      </AnimatedSection>

      <ClientJourney />

      <AnimatedSection className="mx-auto mt-16 w-full max-w-6xl px-6" delay={0.1}>
        <div className="grid gap-4 md:grid-cols-4">
          <article className="glass-card p-5">
            <Sparkles className="text-blue-700" size={18} />
            <h3 className="mt-3 text-lg font-semibold text-slate-900">Прозрачные условия</h3>
            <p className="mt-2 text-sm text-slate-600">
              Вы заранее понимаете стоимость, покрытие и ограничения по каждому варианту.
            </p>
          </article>
          <article className="glass-card p-5">
            <HandCoins className="text-blue-700" size={18} />
            <h3 className="mt-3 text-lg font-semibold text-slate-900">Оптимизация бюджета</h3>
            <p className="mt-2 text-sm text-slate-600">
              Сравниваем предложения и помогаем не переплачивать за лишние опции.
            </p>
          </article>
          <article className="glass-card p-5">
            <BadgeCheck className="text-blue-700" size={18} />
            <h3 className="mt-3 text-lg font-semibold text-slate-900">Сопровождение после сделки</h3>
            <p className="mt-2 text-sm text-slate-600">
              Поддерживаем после оформления: продление, правки, ответы по действию полиса.
            </p>
          </article>
          <article className="glass-card p-5">
            <div className="flex gap-2 text-blue-700">
              <Car size={18} />
              <Plane size={18} />
              <HomeIcon size={18} />
            </div>
            <h3 className="mt-3 text-lg font-semibold text-slate-900">Ключевые направления</h3>
            <p className="mt-2 text-sm text-slate-600">
              ОСАГО, КАСКО, Синяя карта и ипотечное страхование с единым сервисом и коммуникацией.
            </p>
          </article>
        </div>
      </AnimatedSection>

      <CtaBanner
        title="Готовы обсудить ваш кейс?"
        text="Начните с короткого сообщения в Telegram или МАКС. Также новости и обновления публикуем в группе VK."
      />
    </div>
  );
}
