"use client";

import {useState} from "react";
import {motion, AnimatePresence} from "framer-motion";
import {Menu, X, Phone, ChevronDown} from "lucide-react";
import {navLinks, siteConfig} from "@/lib/config/site";
import {RegistrationModal} from "@/components/ui";

function Logo() {
    return (
        <a href="/" className="flex items-center gap-2.5 group" aria-label="АТЕ Клиник — на главную">
            <div
                className="icon-wrap w-10 h-10 rounded-xl transition-transform duration-300 group-hover:scale-110"
                style={{background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))"}}
            >
                <span className="text-white text-lg font-bold">A</span>
            </div>
            <div className="leading-none">
                <span className="text-xl font-bold text-primary">ATE</span>
                <span className="text-xl font-light text-accent"> Clinic</span>
            </div>
        </a>
    );
}

function NavLink({label, href}: { label: string; href: string }) {
    return (
        <a
            href={href}
            className="group relative py-1 text-sm font-medium text-text-muted hover:text-primary
                       transition-colors duration-200"
        >
            {label}
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-0 rounded-full bg-accent
                             transition-[width] duration-200 ease-out group-hover:w-full"/>
        </a>
    );
}

function PhoneCta() {
    return (
        <a
            href={siteConfig.phoneHref}
            className="relative flex items-center gap-2 text-sm font-semibold text-primary
                 hover:text-accent transition-colors duration-200 group"
        >
      <span className="relative flex-shrink-0">
        <Phone size={15} className="relative z-10"/>
        <span
            className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"
            style={{background: "color-mix(in srgb, var(--color-accent) 30%, transparent)"}}
        />
      </span>
            {siteConfig.phone}
        </a>
    );
}

function MobileNavLink({label, href, onClick, index}: {
    label: string;
    href: string;
    onClick: () => void;
    index: number
}) {
    return (
        <motion.a
            href={href}
            onClick={onClick}
            initial={{opacity: 0, x: -16}}
            animate={{opacity: 1, x: 0}}
            transition={{delay: index * 0.05, duration: 0.2}}
            className="flex items-center justify-between py-3 border-b border-border/50
                 text-[0.9375rem] font-medium 
                 hover:text-primary hover:pl-1 transition-all duration-200"
        >
            {label}
            <ChevronDown size={14} className="-rotate-90 opacity-30"/>
        </motion.a>
    );
}

export function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const closeMobile = () => setMobileOpen(false);
    const [modalOpen, setModalOpen] = useState(false);

    return (
        <>
            <header className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-b
        border-border shadow-sm">
                <div className="container">
                    <div className="flex items-center justify-between h-16 lg:h-20">
                        <Logo/>

                        <nav className="hidden lg:flex items-center gap-8" aria-label="Основная навигация">
                            {navLinks.map((l) =>
                                <NavLink key={l.href} label={l.label} href={l.href}/>
                            )}
                        </nav>

                        <div className="hidden lg:flex items-center gap-5">
                            <PhoneCta/>
                            <a  onClick={() => setModalOpen(true)}
                                className="btn btn-accent relative overflow-hidden group"
                            >
                                <span className="relative z-10">Записаться онлайн</span>
                                <span
                                    className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-in-out"
                                    style={{background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)"}}
                                />
                            </a>
                        </div>

                        <button
                            className="lg:hidden p-2 text-primary rounded-lg hover:bg-subtle transition-colors"
                            onClick={() => setMobileOpen((v) => !v)}
                            aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
                            aria-expanded={mobileOpen}
                        >
                            <AnimatePresence mode="wait" initial={false}>
                                {mobileOpen ? (
                                    <motion.span key="close" initial={{rotate: -90, opacity: 0}}
                                                 animate={{rotate: 0, opacity: 1}} exit={{rotate: 90, opacity: 0}}
                                                 transition={{duration: 0.15}}>
                                        <X size={24}/>
                                    </motion.span>
                                ) : (
                                    <motion.span key="open" initial={{rotate: 90, opacity: 0}}
                                                 animate={{rotate: 0, opacity: 1}} exit={{rotate: -90, opacity: 0}}
                                                 transition={{duration: 0.15}}>
                                        <Menu size={24}/>
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </button>
                    </div>
                </div>

                <AnimatePresence>
                    {mobileOpen && (
                        <motion.div
                            initial={{opacity: 0, height: 0}}
                            animate={{opacity: 1, height: "auto"}}
                            exit={{opacity: 0, height: 0}}
                            transition={{duration: 0.25, ease: "easeOut"}}
                            className="lg:hidden bg-white border-t border-border overflow-hidden"
                        >
                            <nav className="container py-3 flex flex-col" aria-label="Мобильная навигация">
                                {navLinks.map((l, i) => (
                                    <MobileNavLink key={l.href} label={l.label} href={l.href} onClick={closeMobile}
                                                   index={i}/>
                                ))}
                                <a href={siteConfig.phoneHref}
                                   className="flex items-center gap-2 py-3 text-sm font-semibold text-primary">
                                    <Phone size={15}/>{siteConfig.phone}
                                </a>
                                <a href="#hero-form" onClick={closeMobile}
                                   className="btn btn-accent mt-1 w-full justify-center">
                                    Записаться онлайн
                                </a>
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>
            <RegistrationModal open={modalOpen} onClose={() => setModalOpen(false)} />
        </>
    );
}