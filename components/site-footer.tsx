import Link from "next/link";
import { company, menu } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white/75">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold text-slate-900">{company.name}</p>
          <p className="mt-2 text-sm text-slate-500">{company.city}</p>
          <p className="mt-2 text-sm text-slate-500">Телефон: {company.phone}</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-700">Разделы</p>
          <div className="mt-3 flex flex-col gap-2">
            {menu.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-slate-600 hover:text-slate-900">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-700">Быстрый контакт</p>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <a href={company.telegram} target="_blank" rel="noreferrer" className="text-slate-600 hover:text-slate-900">
              Написать в Telegram
            </a>
            <a href={company.maxChat} target="_blank" rel="noreferrer" className="text-slate-600 hover:text-slate-900">
              Написать в МАКС
            </a>
            <a href={company.vk} target="_blank" rel="noreferrer" className="text-slate-600 hover:text-slate-900">
              Группа VK
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
