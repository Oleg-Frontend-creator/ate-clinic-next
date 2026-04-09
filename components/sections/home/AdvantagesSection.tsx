"use client";

import { FadeIn, SectionHeader } from "@/components/ui";
import {ADVANTAGES} from "@/data";

function AdvantageCard({ item, index }: { item: typeof ADVANTAGES[number]; index: number }) {
    return (
        <FadeIn
            delay={index * 0.1}
            whileHover={{ y: -4 }}
            className="card p-6 hover:shadow-xl transition-shadow group cursor-default"
        >
            <div className="flex items-start justify-between mb-4">
                <div
                    className="icon-wrap w-12 h-12 rounded-xl group-hover:scale-110 transition-transform"
                    style={{ background: "linear-gradient(135deg, #e8f8f7, #d4f2f0)" }}
                >
                    <item.icon size={24} className="text-accent" />
                </div>
                <span className="text-3xl font-extrabold text-primary opacity-15 leading-none tabular-nums">
          {item.stat}
        </span>
            </div>
            <h3 className="mb-2">{item.title}</h3>
            <p className="text-sm leading-relaxed">{item.desc}</p>
        </FadeIn>
    );
}

export function AdvantagesSection() {
    return (
        <section id="advantages" className="section bg-subtle">
            <div className="container">
                <SectionHeader badge="Почему выбирают нас" title="Преимущества АТЕ Клиник" />
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {ADVANTAGES.map((a, i) => (
                        <AdvantageCard key={a.title} item={a} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}