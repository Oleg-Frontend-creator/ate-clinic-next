"use client";

import {useState, useEffect, useCallback, useRef} from "react";
import {createPortal} from "react-dom";
import {AnimatePresence, motion} from "framer-motion";
import {
    X, Phone, Send, ClipboardList, Loader2,
    CheckCircle2, AlertCircle, CalendarPlus, ChevronDown,
} from "lucide-react";
import {PhoneInput} from "@/components/ui/PhoneInput";
import {useLeadForm} from "@/lib/hooks/useLeadForm";
import {siteConfig} from "@/lib/config/site";
import {SERVICES} from "@/data";

type Step = "method" | "form" | "success" | "error";

export interface RegistrationModalProps {
    open: boolean;
    onClose: () => void;
    /** Pre-select a direction from the dropdown, e.g. from a service card */
    prefillService?: string;
}

// Сообщение в бот TG
function buildMessage(name: string, phone: string, direction: string, comment: string): string {
    const lines = [
        "📋 *Новая заявка с сайта АТЕ Клиник*",
        "",
        `👤 *Имя:* ${name}`,
        `📞 *Телефон:* ${phone}`,
        `🏥 *Направление:* ${direction || "Не указано"}`,
    ];
    if (comment) lines.push(`💬 *Комментарий:* ${comment}`);
    return lines.join("\n");
}

// отправка в бот и на почту через php-скрипт
async function sendToTelegram(name: string, phone: string, direction: string, comment: string) {
    const res = await fetch("https://ate-clinic.ru/lead.php", {  // ← новое имя
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            text: buildMessage(name, phone, direction, comment),
            name,        // ← добавляем поля для email
            phone,
            direction,
            comment,
        }),
    });
    if (!res.ok) throw new Error("Submit error");
}

function Field({label, required, children}: { label: string; required?: boolean; children: React.ReactNode }) {
    return (
        <div className="space-y-1.5">
            <p className="text-xs font-medium ">
                {label}{required && <span className="text-accent ml-0.5">*</span>}
            </p>
            {children}
        </div>
    );
}

function StepWrap({k, children}: { k: string; children: React.ReactNode }) {
    return (
        <motion.div
            key={k}
            initial={{opacity: 0, x: 10}}
            animate={{opacity: 1, x: 0}}
            exit={{opacity: 0, x: -10}}
            transition={{duration: 0.18}}
        >
            {children}
        </motion.div>
    );
}

// Главный компонент
export function RegistrationModal({open, onClose, prefillService}: RegistrationModalProps) {
    const [step, setStep] = useState<Step>("method");
    const [name, setName] = useState("");
    const [direction, setDirection] = useState(prefillService ?? "");
    const [comment, setComment] = useState("");
    const [submitError, setSubmitError] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    const {form, loading, setPhone, handleSubmit: _hookSubmit} = useLeadForm();

    // Reset everything when modal closes
    const reset = useCallback(() => {
        setStep("method");
        setName("");
        setDirection(prefillService ?? "");
        setComment("");
        setSubmitError(false);
    }, [prefillService]);

    const handleClose = useCallback(() => {
        onClose();
        setTimeout(reset, 300);
    }, [onClose, reset]);

    // Escape key
    useEffect(() => {
        if (!open) return;
        const handler = (e: KeyboardEvent) => {
            if (e.key === "Escape") handleClose();
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [open, handleClose]);

    // Body scroll lock
    useEffect(() => {
        if (!open) return;
        const scrollY = window.scrollY;
        Object.assign(document.body.style, {
            overflow: "hidden", position: "fixed",
            top: `-${scrollY}px`, width: "100%",
        });
        return () => {
            Object.assign(document.body.style, {
                overflow: "", position: "", top: "", width: "",
            });
            window.scrollTo(0, scrollY);
        };
    }, [open]);

    // Scroll to top on step change
    useEffect(() => {
        scrollRef.current?.scrollTo({top: 0, behavior: "smooth"});
    }, [step]);

    const isTerminal = step === "success" || step === "error";
    const STEPS: Step[] = ["method", "form"];

    const formValid = name.trim().length >= 2 && form.phone.replace(/\D/g, "").length === 11;

    const handleFormSubmit = async () => {
        if (!formValid || loading) return;
        try {
            await sendToTelegram(name, form.phone, direction, comment);
            setStep("success");
        } catch {
            setStep("error");
        }
    };

    const openTelegram = () => {
        const msg = encodeURIComponent(buildMessage(name, form.phone, direction, comment));
        window.open(`${siteConfig.telegramManager}?text=${msg}`, "_blank");
    };

    // Заголовки шагов
    const stepTitles: Record<Step, string> = {
        method: "Как удобно связаться?",
        form: "Оставьте заявку",
        success: "Заявка принята",
        error: "Что-то пошло не так",
    };

    // Контент шагов
    const renderBody = () => {
        switch (step) {

            case "method":
                return (
                    <StepWrap k="method">
                        <p className="text-sm  mb-5">
                            Выберите удобный способ — мы свяжемся в течение дня.
                        </p>
                        <div className="space-y-3">
                            {([
                                {
                                    icon: ClipboardList,
                                    label: "Форма заявки",
                                    sub: "Заполните имя и телефон — мы перезвоним",
                                    action: () => setStep("form"),
                                },
                                {
                                    icon: Send,
                                    label: "Написать в Telegram",
                                    sub: "Готовое сообщение менеджеру",
                                    action: openTelegram,
                                },
                                {
                                    icon: Phone,
                                    label: "Позвонить нам",
                                    sub: "+7 (968) 392-13-18",
                                    action: () => {
                                        window.location.href = "tel:+79683921318";
                                    },
                                },
                            ] as const).map(({icon: Icon, label, sub, action}) => (
                                <button
                                    key={label}
                                    type="button"
                                    onClick={action}
                                    className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl
                                        border border-border bg-subtle
                                        hover:border-accent hover:bg-white
                                        transition-all duration-200 group text-left"
                                >
                                    <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0
                                        bg-[color-mix(in_srgb,var(--color-accent)_12%,white)]
                                        group-hover:border-accent group-hover:bg-accent
                                        transition-colors duration-200">
                                        <Icon size={18} className="text-accent group-hover:text-white 
                                                                     transition-colors duration-200"/>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold group-hover:text-primary transition-colors">
                                            {label}
                                        </p>
                                        <p className="text-xs mt-0.5">{sub}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </StepWrap>
                );

            case "form":
                return (
                    <StepWrap k="form">
                        <div className="space-y-4">
                            <Field label="Ваше имя" required>
                                <input
                                    type="text"
                                    value={name}
                                    placeholder="Иван Иванов"
                                    onChange={e => setName(e.target.value)}
                                />
                            </Field>

                            <Field label="Телефон" required>
                                <PhoneInput value={form.phone} onChange={setPhone}/>
                            </Field>

                            <Field label="Направление">
                                <div className="relative">
                                    <select
                                        value={direction}
                                        onChange={e => setDirection(e.target.value)}
                                        className="w-full appearance-none pr-8"
                                    >
                                        <option value="">Выберите направление</option>
                                        {SERVICES.map(service => (
                                            <option key={service.title} value={service.title}>{service.title}</option>
                                        ))}
                                    </select>
                                    <ChevronDown
                                        size={16}
                                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 "
                                    />
                                </div>
                            </Field>

                            <Field label="Комментарий">
                                <textarea
                                    rows={3}
                                    value={comment}
                                    placeholder="Укажите удобное время или вопрос…"
                                    onChange={e => setComment(e.target.value)}
                                />
                            </Field>

                            <button
                                type="button"
                                onClick={handleFormSubmit}
                                disabled={!formValid || loading}
                                className="btn btn-accent w-full mt-1"
                            >
                                {loading
                                    ? <Loader2 size={16} className="animate-spin"/>
                                    : "Отправить заявку"
                                }
                            </button>

                            <p className="text-xs text-faint text-center">
                                * Имя и телефон обязательны. Нажимая кнопку, вы соглашаетесь
                                с&nbsp;политикой конфиденциальности.
                            </p>
                        </div>
                    </StepWrap>
                );

            case "success":
                return (
                    <StepWrap k="success">
                        <div className="flex flex-col items-center text-center py-6 gap-4">
                            <div className="w-16 h-16 rounded-full flex items-center justify-center
                                bg-[color-mix(in_srgb,var(--color-accent)_12%,white)]">
                                <CheckCircle2 size={32} className="text-accent"/>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-primary mb-1">Заявка отправлена!</h3>
                                <p className="text-sm ">
                                    Мы свяжемся с вами в ближайшее время.
                                </p>
                            </div>
                            <button type="button" onClick={handleClose} className="btn btn-accent mt-2">
                                Закрыть
                            </button>
                        </div>
                    </StepWrap>
                );

            case "error":
                return (
                    <StepWrap k="error">
                        <div className="flex flex-col items-center text-center py-6 gap-4">
                            <div className="w-16 h-16 rounded-full flex items-center justify-center bg-red-50">
                                <AlertCircle size={32} className="text-red-500"/>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-primary mb-1">Ошибка отправки</h3>
                                <p className="text-sm ">
                                    Попробуйте ещё раз или позвоните нам напрямую:&nbsp;
                                    <a href="tel:+79683921318" className="text-accent font-semibold">
                                        +7 (968) 392-13-18
                                    </a>
                                </p>
                            </div>
                            <button type="button" onClick={() => setStep("form")} className="btn btn-outline">
                                Попробовать снова
                            </button>
                        </div>
                    </StepWrap>
                );
        }
    };

    const modal = (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    exit={{opacity: 0}}
                    transition={{duration: 0.2}}
                    className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6"
                    onClick={handleClose}
                >
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"/>

                    <motion.div
                        initial={{opacity: 0, y: 32, scale: 0.97}}
                        animate={{opacity: 1, y: 0, scale: 1}}
                        exit={{opacity: 0, y: 16, scale: 0.97}}
                        transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
                        onClick={e => e.stopPropagation()}
                        className="relative w-full max-w-md max-h-[90vh] flex flex-col
                            bg-white rounded-2xl shadow-2xl overflow-hidden"
                        style={{border: "1px solid var(--color-border)"}}
                    >
                        {/* Accent top bar */}
                        <div className="h-1 w-full shrink-0" style={{background: "var(--gradient-accent)"}}/>

                        {/* Header */}
                        <div className="flex items-start justify-between px-6 pt-5 pb-4 shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="icon-wrap w-10 h-10 icon-wrap-accent rounded-xl shrink-0">
                                    <CalendarPlus size={18} className="text-white"/>
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-faint uppercase tracking-wider mb-0.5">
                                        АТЕ Клиник
                                    </p>
                                    <h2 className="text-base font-bold text-primary leading-tight">
                                        {stepTitles[step]}
                                    </h2>
                                </div>
                            </div>
                            <button
                                onClick={handleClose}
                                className="w-8 h-8 flex items-center justify-center rounded-lg shrink-0 ml-3
                                    text-faint hover:text-gray-900
                                    hover:bg-subtle transition-all"
                                aria-label="Закрыть"
                            >
                                <X size={16}/>
                            </button>
                        </div>

                        {/* Progress bar */}
                        {!isTerminal && (
                            <div className="flex gap-1 px-6 pb-4 shrink-0">
                                {STEPS.map(step => (
                                    <div
                                        key={step}
                                        className="h-0.5 flex-1 rounded-full transition-colors duration-300"
                                        style={{
                                            background: step === step
                                                ? "var(--color-accent)"
                                                : STEPS.indexOf(step) < STEPS.indexOf(step)
                                                    ? "color-mix(in srgb, var(--color-accent) 40%, white)"
                                                    : "var(--color-border)",
                                        }}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Body */}
                        <div
                            ref={scrollRef}
                            className="flex-1 overflow-y-auto overscroll-contain px-6 pb-6"
                            style={{WebkitOverflowScrolling: "touch"}}
                        >
                            <AnimatePresence mode="wait">
                                {renderBody()}
                            </AnimatePresence>
                        </div>

                        {/* Back button */}
                        {step === "form" && (
                            <div className="px-6 pb-5 shrink-0 border-t border-border pt-3">
                                <button
                                    type="button"
                                    onClick={() => setStep("method")}
                                    className="text-xs text-faint hover:
                                        transition-colors flex items-center gap-1"
                                >
                                    ← Назад к выбору способа
                                </button>
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );

    return typeof window !== "undefined" ? createPortal(modal, document.body) : null;
}