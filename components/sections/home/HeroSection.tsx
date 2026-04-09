"use client";

import {motion, AnimatePresence} from "framer-motion";
import {Clock, Award, Users, ChevronRight, Phone} from "lucide-react";
import Image from "next/image";
import {siteConfig} from "@/lib/config/site";
import {useLeadForm} from "@/lib/hooks/useLeadForm";
import {PhoneInput} from "@/components/ui";
import {MAIN_STATS, SYMPTOMS} from "@/data";

function StatItem({icon: Icon, value, label}: typeof MAIN_STATS[number]) {
    return (
        <div className="flex items-center gap-3">
            <div className="icon-wrap icon-wrap-primary w-9 h-9 sm:w-12 sm:h-12 rounded-xl flex-shrink-0">
                <Icon size={18} color="white"/>
            </div>
            <div>
                <p className="text-[length:clamp(1.125rem,4vw,1.5rem)] font-extrabold leading-none"
                   style={{color: "var(--color-primary)"}}>
                    {value}
                </p>
                <p className="text-[length:clamp(0.625rem,2vw,0.8125rem)]"
                   style={{color: "var(--color-text-faint)"}}>
                    {label}
                </p>
            </div>
        </div>
    );
}

function SuccessState({onReset}: { onReset: () => void }) {
    return (
        <motion.div
            key="success"
            initial={{opacity: 0, scale: 0.95}}
            animate={{opacity: 1, scale: 1}}
            exit={{opacity: 0}}
            className="text-center py-6"
        >
            <div className="icon-wrap icon-wrap-accent w-14 h-14 sm:w-16 sm:h-16 rounded-full mx-auto mb-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5"
                          strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </div>
            <h3 className="mb-2">Заявка принята!</h3>
            <p className="text-sm">
                Наш менеджер свяжется с вами в течение 30 минут
                и подберет подходящего специалиста.
            </p>
            <button
                onClick={onReset}
                className="mt-4 text-sm underline"
                style={{color: "var(--color-accent)"}}
            >
                Отправить еще одну заявку
            </button>
        </motion.div>
    );
}

function SymptomChip({
                         label,
                         active,
                         onClick,
                     }: {
    label: string;
    active: boolean;
    onClick: () => void;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full border text-[11px] font-medium transition-all"
            style={{
                borderColor: active ? "var(--color-accent)" : "var(--color-border)",
                background: active ? "color-mix(in srgb, var(--color-accent) 12%, white)" : "white",
                color: active ? "var(--color-accent)" : "var(--color-text-muted)",
            }}
        >
            {label}
        </button>
    );
}

export function HeroSection() {
    const {form, loading, submitted, setPhone, setSymptom, handleSubmit, reset} = useLeadForm();

    const toggleSymptom = (s: string) =>
        setSymptom(form.symptom === s ? "" : s);

    return (
        <section
            className="relative min-h-screen pt-20 lg:pt-24 overflow-hidden section"
            style={{background: "var(--gradient-hero)"}}
        >
            {/* Decorative blobs */}
            <div aria-hidden className="absolute top-20 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
                 style={{background: "radial-gradient(circle, var(--color-accent), transparent)"}}/>
            <div aria-hidden className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10 pointer-events-none"
                 style={{background: "radial-gradient(circle, var(--color-primary), transparent)"}}/>

            {/* Branch chips — desktop only */}
            <div className="absolute top-24 right-4 lg:right-8 z-10 hidden lg:flex flex-col gap-2">
                {siteConfig.branches.map((b, i) => (
                    <motion.div
                        key={b.metro}
                        initial={{opacity: 0, x: 20}}
                        animate={{opacity: 1, x: 0}}
                        transition={{delay: 1 + i * 0.1}}
                        className="flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5
                                   shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                    >
                        <span className="w-3 h-3 rounded-full flex-shrink-0"
                              style={{backgroundColor: b.metroColor}}/>
                        <span className="text-xs font-medium"
                              style={{color: "var(--color-text-muted)"}}
                        >
                            {b.metro}
                        </span>
                    </motion.div>
                ))}
            </div>

            <div className="container py-6 sm:py-8 lg:py-16">
                <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">

                    {/* LEFT */}
                    <div className="order-2 lg:order-1 min-w-0">
                        <motion.div
                            initial={{opacity: 0, y: 30}}
                            animate={{opacity: 1, y: 0}}
                            transition={{duration: 0.7}}
                        >
                            {/* Work hours badge */}
                            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm
                                            rounded-full px-3 py-1.5 mb-5 shadow-sm"
                            >
                                <Clock size={13} color="var(--color-accent)"/>
                                <span className="text-xs font-medium" style={{color: "var(--color-accent)"}}>
                                    {siteConfig.workHours}
                                </span>
                            </div>

                            <h1 className="mb-4">
                                Многопрофильная клиника —{" "}
                                <span className="text-gradient inline-block">от ЛОРа до кардиолога в одном визите </span>
                            </h1>

                            <p className="mb-7 max-w-lg text-xl">
                                Индивидуальный подход и настоящая забота в шаге от метро Октябрьское поле
                            </p>

                            {/* Form card */}
                            <motion.div
                                id="hero-form"
                                initial={{opacity: 0, y: 20}}
                                animate={{opacity: 1, y: 0}}
                                transition={{delay: 0.4, duration: 0.6}}
                                className="card p-4 sm:p-6 shadow-xl"
                            >
                                <AnimatePresence mode="wait">
                                    {submitted ? (
                                        <SuccessState onReset={reset}/>
                                    ) : (
                                        <motion.div
                                            key="form"
                                            initial={{opacity: 0}}
                                            animate={{opacity: 1}}
                                            exit={{opacity: 0}}
                                        >
                                            {/* Form header */}
                                            <div className="mb-4">
                                                <h3>Не знаете к какому врачу?</h3>
                                                <p className="text-xs mt-0.5">
                                                    Опишите что беспокоит — мы подберем специалиста и перезвоним
                                                </p>
                                            </div>

                                            {/* Symptom chips */}
                                            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
                                                {SYMPTOMS.map((symptom) => (
                                                    <SymptomChip
                                                        key={symptom}
                                                        label={symptom}
                                                        active={form.symptom === symptom}
                                                        onClick={() => toggleSymptom(symptom)}
                                                    />
                                                ))}
                                            </div>

                                            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                                                {/* Symptom textarea — overrides base input styles minimally */}
                                                <textarea
                                                    placeholder="Или опишите своими словами: что болит, как давно..."
                                                    value={form.symptom}
                                                    onChange={(e) =>
                                                        setSymptom(e.target.value)}
                                                    rows={2}
                                                    aria-label="Описание симптомов"
                                                />

                                                {/* Phone + submit */}
                                                <div className="flex gap-2">
                                                    <PhoneInput
                                                        value={form.phone}
                                                        onChange={setPhone}
                                                        className="flex-1 min-w-0"
                                                    />
                                                    <motion.button
                                                        type="submit"
                                                        disabled={loading}
                                                        whileHover={{scale: 1.02}}
                                                        whileTap={{scale: 0.98}}
                                                        className="btn btn-accent flex-shrink-0 px-3 sm:px-5
                                                                   text-[length:clamp(0.6875rem,2vw,0.875rem)]"
                                                    >
                                                        {loading ? "..." : (
                                                            <>
                                                                <span>Подобрать врача</span>
                                                                <ChevronRight size={15}/>
                                                            </>
                                                        )}
                                                    </motion.button>
                                                </div>

                                                {/* Divider */}
                                                <div className="flex items-center gap-3">
                                                    <div className="flex-1 h-px bg-gray-100"/>
                                                    <span className="text-[11px]"
                                                          style={{color: "var(--color-text-faint)"}}>или</span>
                                                    <div className="flex-1 h-px bg-gray-100"/>
                                                </div>

                                                {/* Call */}
                                                <a
                                                    href={siteConfig.phoneHref}
                                                    className="btn btn-outline text-[length:clamp(0.75rem,2vw,0.875rem)]"
                                                >
                                                    <Phone size={14}/>
                                                    Позвонить: {siteConfig.phone}
                                                </a>

                                                <p className="text-[10px] text-center"
                                                   style={{color: "var(--color-border)"}}>
                                                    Нажимая кнопку, вы соглашаетесь с политикой обработки персональных
                                                    данных
                                                </p>
                                            </form>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* RIGHT — doctor photo */}
                    <motion.div
                        className="order-1 lg:order-2 flex justify-center"
                        initial={{opacity: 0, scale: 0.9}}
                        animate={{opacity: 1, scale: 1}}
                        transition={{duration: 0.8, delay: 0.3}}
                    >
                        <div className="relative">
                            <div className="w-56 h-56 xs:w-72 xs:h-72 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px]
                              rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                                <Image
                                    src="https://arsmedical.ru/upload/iblock/3e4/3e423bdec6e902fac63abfe947defb2b.png"
                                    alt="Владелец АТЕ Клиник"
                                    width={440}
                                    height={440}
                                    className="w-full h-full object-cover"
                                    priority
                                />
                            </div>

                            {/* Badge — bottom left */}
                            <motion.div
                                initial={{opacity: 0, y: 10}}
                                animate={{opacity: 1, y: 0}}
                                transition={{delay: 1.2}}
                                className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4
                           bg-white rounded-2xl px-3 py-2 sm:px-5 sm:py-3
                           shadow-lg flex items-center gap-2 sm:gap-3"
                            >
                                <div
                                    className="icon-wrap icon-wrap-accent w-8 h-8 sm:w-10 sm:h-10 rounded-full flex-shrink-0">
                                    <Award size={16} color="white"/>
                                </div>
                                <div>
                                    <p className="text-[length:clamp(0.6875rem,2vw,0.875rem)] font-bold text-primary">
                                        Арсен Шебхузов, главный врач
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/* ── Stats bar ── */}
                <motion.div
                    initial={{opacity: 0, y: 30}}
                    animate={{opacity: 1, y: 0}}
                    transition={{delay: 0.8, duration: 0.6}}
                    className="card mt-10 sm:mt-16 p-4 sm:p-6 lg:p-8 shadow-lg"
                >
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                        {MAIN_STATS.map((s) => (
                            <StatItem key={s.label} {...s} />
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}