"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircleMore, PhoneCall, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { company, menu } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-3 z-50">
      <div className="mx-auto flex w-[min(82rem,calc(100vw-1.5rem))] items-center justify-between rounded-2xl border border-indigo-200/80 bg-white/70 px-5 py-3 shadow-[0_16px_44px_rgba(30,64,175,0.16)] backdrop-blur-2xl">
        <Link href="/" className="flex items-center gap-2 text-slate-900" onClick={closeMenu}>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">Страховой сервис</p>
            <p className="text-base font-semibold text-slate-900">{company.name}</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-2xl border border-indigo-100 bg-white/80 p-1.5 md:flex">
          {menu.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-3 py-2 text-sm transition ${
                  active
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href={`tel:${company.phone}`} className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white/90 px-3 py-2 text-sm text-slate-700">
            <PhoneCall size={15} />
            {company.phone}
          </a>
          <a href={company.maxChat} target="_blank" rel="noreferrer" className="btn-secondary inline-flex items-center gap-2">
            <ShieldCheck size={16} />
            Написать в МАКС
          </a>
          <a href={company.telegram} target="_blank" rel="noreferrer" className="btn-primary inline-flex items-center gap-2">
            <MessageCircleMore size={16} />
            Telegram
          </a>
        </div>

        <button
          className="inline-flex rounded-xl border border-indigo-200 bg-white p-2.5 text-slate-700 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Открыть меню"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        {open ? (
        <div className="absolute left-0 right-0 top-[calc(100%+0.5rem)] mx-auto w-[min(82rem,calc(100vw-1.5rem))] rounded-2xl border border-indigo-200 bg-white/95 px-6 pb-5 shadow-[0_16px_44px_rgba(30,64,175,0.16)] backdrop-blur-2xl md:hidden">
          <nav className="flex flex-col gap-2 pt-4">
            {menu.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`rounded-lg px-3 py-2 text-sm ${
                    active
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a href={company.maxChat} target="_blank" rel="noreferrer" className="btn-secondary text-center">
              МАКС
            </a>
            <a href={company.telegram} target="_blank" rel="noreferrer" className="btn-primary text-center">
              Telegram
            </a>
          </div>
        </div>
      ) : null}
      </div>
    </header>
  );
}
