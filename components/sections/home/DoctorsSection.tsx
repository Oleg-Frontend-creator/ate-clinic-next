"use client";

import Image from "next/image";
import {FadeIn} from "@/components/ui/FadeIn";
import {SectionHeader} from "@/components/ui/SectionHeader";
import {DOCTORS} from "@/data";

function DoctorCard({doctor, index}: { doctor: typeof DOCTORS[number]; index: number }) {
    return (
        <FadeIn
            delay={index * 0.1}
            whileHover={{y: -5}}
            className="h-full"
        >
            <div className="card overflow-hidden hover:shadow-xl transition-all group h-full flex flex-col">
                <div className="h-120 shrink-0 overflow-hidden relative bg-gradient-to-b from-[#f0f7ff] to-[#e8f4f8]">
                    <Image
                        src={doctor.img}
                        alt={doctor.name}
                        fill
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        unoptimized
                    />
                </div>
                <div className="p-5 flex flex-col flex-1">
                    <h3 className="mb-1 text-base">{doctor.name}</h3>
                    <p className="text-sm font-semibold text-accent mb-2">{doctor.specialty}</p>
                    <p className="text-sm leading-snug">{doctor.bio}</p>
                </div>
            </div>
        </FadeIn>
    );
}

export function DoctorsSection() {
    return (
        <section id="doctors" className="section bg-subtle">
            <div className="container">
                <SectionHeader badge="Наша команда" title="Ведущие специалисты"/>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {DOCTORS.map((d, i) => (
                        <DoctorCard key={d.name} doctor={d} index={i}/>
                    ))}
                </div>
            </div>
        </section>
    );
}