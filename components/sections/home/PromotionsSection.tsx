"use client";

import { Gift, Percent, Calendar } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";

type PromoVariant = "accent" | "primary";

const PROMOS = [
    { icon: Gift,     title: "Первичная консультация — бесплатно",  desc: "При записи через сайт первый приём у терапевта бесплатно. Акция действует до конца месяца.",                                                      badge: "Хит",     variant: "accent"  as PromoVariant },
    { icon: Percent,  title: "Скидка 20% на комплексный чек-ап",    desc: "Полное обследование организма за один день со скидкой 20%. Включает анализы, УЗИ и консультации.",                                                  badge: "-20%",    variant: "primary" as PromoVariant },
    { icon: Calendar, title: "Ведение беременности от 45 000 ₽",    desc: "Программа наблюдения беременности с персональным акушером-гинекологом и всеми необходимыми обследованиями.",                                        badge: "Выгодно", variant: "accent"  as PromoVariant },
] as const;

// Variant → CSS-переменная. Всего два цвета — accent и primary.
const VARIANT_VAR: Record<PromoVariant, string> = {
    accent:  "var(--color-accent)",
    primary: "var(--color-primary)",
};

function PromoCard({ p, index }: { p: typeof PROMOS[number]; index: number }) {
    const color = VARIANT_VAR[p.variant];

    return (
        <FadeIn
            delay={index * 0.15}
            whileHover={{ y: -5 }}
            className="card relative p-6 bg-gradient-to-br from-white to-[--color-bg-subtle]
                 hover:shadow-xl transition-all"
        >
            {/* Badge */}
            <span
                className="absolute top-4 right-4 px-3 py-1 rounded-full text-white text-xs font-bold"
                style={{ backgroundColor: color }}
            >
        {p.badge}
      </span>

            {/* Icon */}
            <div
                className="icon-wrap w-14 h-14 rounded-xl mb-4"
                style={{ background: `color-mix(in srgb, ${color} 15%, white)` }}
            >
                <p.icon size={28} style={{ color }} />
            </div>

            <h3 className="mb-2 pr-16">{p.title}</h3>
            <p className="text-sm leading-relaxed">{p.desc}</p>

            <button
                className="btn mt-5 text-white text-xs"
                style={{ background: `linear-gradient(135deg, ${color}, color-mix(in srgb, ${color} 85%, black))` }}
            >
                Подробнее
            </button>
        </FadeIn>
    );
}

export function PromotionsSection() {
    return (
        <section id="promotions" className="section bg-[--color-bg]">
            <div className="container">
                <SectionHeader badge="Специальные предложения" title="Акции и скидки" />
                <div className="grid md:grid-cols-3 gap-6">
                    {PROMOS.map((p, i) => (
                        <PromoCard key={p.title} p={p} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}