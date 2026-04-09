import {MapPin, Phone, Mail, Clock, ExternalLink} from "lucide-react";
import {siteConfig, navLinks, footerServices} from "@/lib/config/site";

function TelegramIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path
                d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L8.32 13.617l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.828.942z"/>
        </svg>
    );
}

function WhatsAppIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path
                d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
    );
}

function VkIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path
                d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.864-.525-2.05-1.727-1.033-1-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4.03 8.57 4.03 8.096c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.677.864 2.49 2.303 4.675 2.896 4.675.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.204.17-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.254-1.406 2.151-3.574 2.151-3.574.119-.254.322-.491.763-.491h1.744c.525 0 .644.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.745.847 1.32 1.558 1.473 2.049.17.49-.085.744-.576.744z"/>
        </svg>
    );
}

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
    telegram: <TelegramIcon/>,
    whatsapp: <WhatsAppIcon/>,
    vk: <VkIcon/>,
};

function ColTitle({children}: { children: React.ReactNode }) {
    return (
        <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4 opacity-50">
            {children}
        </h4>
    );
}

function FooterLink({href, children}: { href: string; children: React.ReactNode }) {
    return (
        <li>
            <a href={href}
               className="text-sm text-white/60 hover:text-white transition-all duration-200
                          inline-flex items-center gap-1 group hover:translate-x-1"
            >
                <span className="w-0 group-hover:w-3 h-[2px] bg-accent
                                 transition-all duration-200 flex-shrink-0"/>
                {children}
            </a>
        </li>
    );
}

function BranchCard({branch}: { branch: typeof siteConfig.branches[number] }) {
    return (
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-2">
            <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{backgroundColor: branch.metroColor}}/>
                <span className="text-xs font-semibold text-white/50">{branch.metro}</span>
            </div>
            <p className="text-sm font-semibold text-white leading-snug">{branch.name}</p>
            <div className="flex items-start gap-1.5 text-white/50">
                <MapPin size={12} className="mt-0.5 flex-shrink-0"/>
                <span className="text-xs">{branch.address}</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/50">
                <Clock size={12} className="flex-shrink-0"/>
                <span className="text-xs">{branch.hours}</span>
            </div>
            <a
                href={`tel:${branch.phone.replace(/\D/g, "")}`}
                className="flex items-center gap-1.5 text-xs font-semibold text-accent
                   hover:text-white transition-colors mt-1"
            >
                <Phone size={12}/>
                {branch.phone}
            </a>
        </div>
    );
}

export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer id="footer" className="text-white" style={{background: "var(--gradient-footer)"}}>
            <div className="container py-16">
                {/* ── Top grid ── */}
                <div className="grid lg:grid-cols-[1fr_1.5fr_1.2fr] gap-12 mb-12">
                    {/* Col 1 — Brand */}
                    <div>
                        <div className="flex items-center gap-2.5 mb-5">
                            <div className="icon-wrap w-11 h-11 rounded-xl bg-white/10">
                                <span className="text-white text-xl font-bold">A</span>
                            </div>
                            <div className="leading-none">
                                <span className="text-xl font-bold text-white">ATE</span>
                                <span className="text-xl font-light text-accent"> Clinic</span>
                            </div>
                        </div>

                        <p className="text-sm leading-relaxed text-white/60 mb-6 max-w-xs">
                            Многопрофильный медицинский центр европейского уровня в Москве.
                            Заботимся о вашем здоровье с {siteConfig.foundedYear} года.
                        </p>

                        <div className="flex items-center gap-2 mb-6 text-white/70">
                            <Clock size={14} className="text-accent flex-shrink-0"/>
                            <span className="text-sm">{siteConfig.workHours}</span>
                        </div>
                        {/* Socials */}
                        <div className="flex items-center gap-3">
                            {siteConfig.socials.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                    className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center
                             text-white/70 hover:bg-accent hover:text-white
                             transition-all duration-200 hover:scale-110"
                                >
                                    {SOCIAL_ICONS[s.icon]}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Col 2 — Links */}
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <ColTitle>Клиника</ColTitle>
                            <ul className="flex flex-col gap-3">
                                {navLinks.map((l) => <FooterLink key={l.href} href={l.href}>{l.label}</FooterLink>)}
                            </ul>
                        </div>
                        <div>
                            <ColTitle>Услуги</ColTitle>
                            <ul className="flex flex-col gap-3">
                                {footerServices.map((s) => <FooterLink key={s.href}
                                                                       href={s.href}>{s.label}</FooterLink>)}
                                <li>
                                    <a href="/uslugi"
                                       className="text-xs font-semibold text-accent hover:text-white transition-colors inline-flex items-center gap-1 mt-1">
                                        Все услуги <ExternalLink size={11}/>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Col 3 — Branches */}
                    <div>
                        <ColTitle>Наши филиалы</ColTitle>
                        <div className="flex flex-col gap-3">
                            {siteConfig.branches.map((b) => <BranchCard key={b.name} branch={b}/>)}
                        </div>
                    </div>
                </div>

                {/* ── License bar ── */}
                <div className="py-4 px-5 rounded-[--radius-lg] bg-white/5 border border-white/10
                        flex flex-wrap items-center gap-x-4 gap-y-2 mb-8">
                    <span className="text-xs text-white/40">Лицензия Минздрава РФ №{siteConfig.licenseNumber}</span>
                    <span className="hidden sm:block w-px h-3 bg-white/20"/>
                    <span className="text-xs text-white/40">Медицинская деятельность разрешена в соответствии с законодательством РФ</span>
                    <a href="/licenziya"
                       className="text-xs text-accent hover:text-white transition-colors ml-auto flex items-center gap-1">
                        Просмотреть <ExternalLink size={11}/>
                    </a>
                </div>

                {/* ── Bottom bar ── */}
                <div
                    className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
                    <p className="text-xs text-white/40">© {year} АТЕ Клиник. Все права защищены.</p>
                    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-white/40">
                        <a href="/privacy" className="hover:text-white/70 transition-colors">Политика
                            конфиденциальности</a>
                        <span className="hidden sm:block w-px h-3 bg-white/20"/>
                        <a href="/agreement" className="hover:text-white/70 transition-colors">Пользовательское
                            соглашение</a>
                        <span className="hidden sm:block w-px h-3 bg-white/20"/>
                        <a href={`mailto:${siteConfig.email}`}
                           className="flex items-center gap-1.5 hover:text-accent transition-colors">
                            <Mail size={12}/>{siteConfig.email}
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}