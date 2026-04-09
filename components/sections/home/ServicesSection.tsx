"use client";

import Image from "next/image";
import {ArrowRight} from "lucide-react";
import {FadeIn, SectionHeader} from "@/components/ui";
import {SERVICES} from "@/data";


function ServiceCard({s, index}: { s: typeof SERVICES[number]; index: number }) {
    return (
        <FadeIn
            delay={index * 0.08}
            whileHover={{y: -6}}
            className="card overflow-hidden hover:shadow-xl transition-all group cursor-pointer
                       flex flex-col h-full"
        >
            <div className="h-44 overflow-hidden relative">
                <Image
                    src={s.img}
                    alt={s.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
            </div>
            <div className="p-5 flex flex-col flex-1">
                <h3 className="mb-1.5">{s.title}</h3>
                <p className="text-sm leading-relaxed mb-3 flex-1">{s.desc}</p>
                <div className="flex items-center justify-between">
                    <span className="text-[length:0.9375rem] font-bold text-accent">{s.price}</span>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center
              bg-[color-mix(in_srgb,var(--color-accent)_10%,white)]
              group-hover:bg-accent transition-colors"
                    >
                        <ArrowRight size={18} className="text-accent group-hover:text-white transition-colors"/>
                    </div>
                </div>
            </div>
        </FadeIn>
    );
}

export function ServicesSection() {
    return (
        <section id="services" className="section bg-[--color-bg]">
            <div className="container">
                <SectionHeader badge="Направления" title="Популярные услуги"/>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {SERVICES.map((s, i) => (
                        <ServiceCard key={s.title} s={s} index={i}/>
                    ))}
                </div>
            </div>
        </section>
    );
}