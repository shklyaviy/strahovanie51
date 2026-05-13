import { company } from "@/data/site";

type CtaBannerProps = {
  title: string;
  text: string;
};

export function CtaBanner({ title, text }: CtaBannerProps) {
  return (
    <section className="mx-auto mt-10 w-full max-w-6xl px-6">
      <div className="glass-card flex flex-col items-start justify-between gap-4 p-6 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">{text}</p>
        </div>
        <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
          <a href={company.maxChat} target="_blank" rel="noreferrer" className="btn-secondary text-center">
            Написать в МАКС
          </a>
          <a href={company.telegram} target="_blank" rel="noreferrer" className="btn-primary text-center">
            Написать в Telegram
          </a>
        </div>
      </div>
    </section>
  );
}
