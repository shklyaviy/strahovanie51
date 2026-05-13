import Image from "next/image";

type PageHeroProps = {
  title: string;
  subtitle: string;
  image?: string;
};

export function PageHero({ title, subtitle, image }: PageHeroProps) {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 pt-14">
      <div className="hero-card grid items-center gap-6 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="eyebrow">Страхование 51</p>
          <h1 className="mt-4 text-3xl font-semibold text-slate-900 md:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-base text-slate-600 md:text-lg">{subtitle}</p>
        </div>
        {image ? (
          <div className="photo-wrap aspect-[4/3] soft-border">
            <Image src={image} alt={title} fill sizes="(max-width: 768px) 100vw, 35vw" className="object-cover" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
