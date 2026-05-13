import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Product } from "@/data/site";

type ProductCardProps = {
  item: Product;
};

export function ProductCard({ item }: ProductCardProps) {
  return (
    <article className="glass-card p-6">
      <div className="photo-wrap mb-4 aspect-[16/9] soft-border">
        <Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
      </div>
      <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
      <p className="mt-2 text-sm text-slate-600">{item.subtitle}</p>
      <ul className="mt-4 space-y-2 text-sm text-slate-500">
        {item.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-2">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-600" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
      <Link href={`/${item.slug}`} className="mt-5 inline-flex items-center gap-2 text-blue-700 hover:text-blue-800">
        {item.cta}
        <ArrowUpRight size={16} />
      </Link>
    </article>
  );
}
