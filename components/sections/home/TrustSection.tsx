"use client";

import { ShieldCheck, FileCheck, Award, Star } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";

const ITEMS = [
    { icon: ShieldCheck, title: "Лицензия Минздрава", desc: "Лицензия №ЛО-77-01-021543 на осуществление медицинской деятельности"  },
    { icon: FileCheck,   title: "Сертификаты ISO",    desc: "Международный сертификат качества ISO 9001:2015"                       },
    { icon: Award,       title: "Награды и премии",   desc: "Лауреат премии «Лучшая клиника Москвы» 2024, 2025"                     },
    { icon: Star,        title: "Рейтинг 4.9/5",      desc: "Более 12 000 отзывов на ПроДокторов, Яндекс и Google"                  },
] as const;

function TrustCard({ item, index }: { item: typeof ITEMS[number]; index: number }) {
    return (
        <FadeIn delay={index * 0.1} className="card text-center p-6 bg-subtle">
            <div className="icon-wrap icon-wrap-primary w-16 h-16 rounded-2xl mx-auto mb-4">
                <item.icon size={28} color="white" />
            </div>
            <h3 className="mb-2 text-base">{item.title}</h3>
            <p className="text-sm leading-relaxed">{item.desc}</p>
        </FadeIn>
    );
}

export function TrustSection() {
    return (
        <section className="section bg-[--color-bg]">
            <div className="container">
                <SectionHeader badge="Доверие и качество" title="Лицензии и сертификаты" />
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {ITEMS.map((item, i) => (
                        <TrustCard key={item.title} item={item} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}