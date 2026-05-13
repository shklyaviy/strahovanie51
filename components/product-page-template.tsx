import { CheckCircle2 } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";

type ProductPageTemplateProps = {
  title: string;
  subtitle: string;
  points: string[];
  notes: string[];
  image: string;
};

export function ProductPageTemplate({
  title,
  subtitle,
  points,
  notes,
  image,
}: ProductPageTemplateProps) {
  return (
    <div className="pb-12">
      <PageHero title={title} subtitle={subtitle} image={image} />
      <AnimatedSection className="mx-auto mt-10 w-full max-w-6xl px-6">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="glass-card p-6">
            <h2 className="text-2xl font-semibold text-slate-900">Что входит</h2>
            <ul className="mt-4 space-y-3">
              {points.map((point) => (
                <li key={point} className="flex gap-3 text-sm text-slate-600">
                  <CheckCircle2 size={16} className="mt-0.5 text-blue-700" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="glass-card p-6">
            <h2 className="text-2xl font-semibold text-slate-900">Важные акценты</h2>
            <ul className="mt-4 space-y-3">
              {notes.map((note) => (
                <li key={note} className="text-sm text-slate-600">
                  {note}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </AnimatedSection>

      <CtaBanner
        title={`Оформить ${title}`}
        text="Напишите в удобный канал, и мы подготовим решение под ваш кейс без сложных терминов и лишней переписки."
      />
    </div>
  );
}
