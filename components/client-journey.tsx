"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, MessageSquareMore, SearchCheck, SlidersHorizontal, ShieldCheck } from "lucide-react";
import { pathSteps } from "@/data/site";

const icons = [MessageSquareMore, SearchCheck, SlidersHorizontal, ShieldCheck];

export function ClientJourney() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % pathSteps.length);
    }, 3200);

    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="mx-auto mt-18 w-full max-w-6xl px-6">
      <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="eyebrow">Путь клиента</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900">Как проходит работа с нами</h2>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Прозрачный сценарий от первого сообщения до готового полиса: вы всегда понимаете следующий шаг и срок.
          </p>
        </div>
        <div className="glass-card grid grid-cols-3 gap-3 p-4 text-center md:w-[360px]">
          <div>
            <p className="text-lg font-semibold text-slate-900">5-10 мин</p>
            <p className="text-xs text-slate-500">на бриф</p>
          </div>
          <div>
            <p className="text-lg font-semibold text-slate-900">2-4</p>
            <p className="text-xs text-slate-500">варианта</p>
          </div>
          <div>
            <p className="text-lg font-semibold text-slate-900">1 канал</p>
            <p className="text-xs text-slate-500">коммуникации</p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="glass-card p-3">
          <div className="space-y-2">
            {pathSteps.map((step, index) => {
              const Icon = icons[index];
              const isActive = activeStep === index;
              return (
                <button
                  key={step.title}
                  onClick={() => setActiveStep(index)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
                    isActive ? "bg-indigo-50 ring-1 ring-indigo-200" : "hover:bg-slate-100/70"
                  }`}
                >
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      isActive ? "bg-indigo-600 text-white" : "bg-white text-indigo-700"
                    }`}
                  >
                    <Icon size={17} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wide text-slate-500">Шаг {index + 1}</span>
                    <span className="block truncate text-sm font-semibold text-slate-900">{step.title}</span>
                  </span>
                  {isActive ? <ArrowRight size={16} className="ml-auto text-indigo-600" /> : null}
                </button>
              );
            })}
          </div>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-200">
            <motion.div
              className="h-full rounded-full bg-indigo-600"
              animate={{ width: `${((activeStep + 1) / pathSteps.length) * 100}%` }}
              transition={{ duration: 0.45 }}
            />
          </div>
        </div>

        {pathSteps.map((step, index) => {
          const Icon = icons[index];
          const isActive = activeStep === index;
          return (
            <motion.article
              key={step.title}
              className={`glass-card p-6 transition lg:min-h-[245px] ${
                isActive ? "block ring-2 ring-indigo-300 shadow-[0_20px_38px_rgba(67,56,202,0.2)]" : "hidden lg:hidden"
              }`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 8 }}
              transition={{ duration: 0.28 }}
            >
              <div className="mb-4 flex items-center justify-between border-b border-indigo-100 pb-4">
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${
                    isActive ? "bg-indigo-600 text-white" : "bg-indigo-50 text-indigo-700"
                  }`}
                >
                  <Icon size={20} />
                </div>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">
                  Шаг {index + 1}
                </span>
              </div>
              <h3 className="text-2xl font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">{step.text}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
