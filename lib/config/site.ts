export const siteConfig = {
    name: "АТЕ Клиник",
    nameEn: "ATE Clinic",
    description: "Многопрофильный медицинский центр европейского уровня в Москве",
    phone: "+7 (968) 392-13-18",
    phoneHref: "tel:+79683921318",
    phoneAlt: "+7 (995) 888-58-03",
    phoneAltHref: "tel:+79958885803",
    email: "info@ate-clinic.ru",
    website: "https://ate-clinic.ru",
    workHours: "Пн–Пт: 9:00 — 19:00",
    foundedYear: 2013,
    licenseNumber: "Л041-01137-77/01334788",
    licensePdf: "/uploads/2024/11/Л041-01137-77_01334788.pdf",
    telegramManager: "https://t.me/galuzinsky_oleg",

    branches: [
        {
            name: "АТЕ Клиник",
            address: "ул. Народного Ополчения, 43, корп. 2",
            metro: "м. Октябрьское поле",
            metroColor: "#7e1ecd",
            phone: "+7 (968) 392-13-18",
            hours: "Пн–Пт: 9:00 — 19:00",
            yandexMaps: "https://yandex.ru/profile/4968111709",
        },
    ],

    // TODO: уточнить реальные ссылки соцсетей у клиента
    socials: [
        {label: "Telegram", href: "https://t.me/ateclinic", icon: "telegram"},
        {label: "WhatsApp", href: "https://wa.me/79683921318", icon: "whatsapp"},
        {label: "ВКонтакте", href: "https://vk.com/ateclinic", icon: "vk"},
    ],
} as const;

export const navLinks = [
    {label: "О клинике", href: "#advantages"},
    {label: "Услуги", href: "#services"},
    {label: "Врачи", href: "#doctors"},
    {label: "Акции", href: "#promotions"},
    {label: "Галерея", href: "#gallery"},
    {label: "Контакты", href: "#footer"},
] as const;

export const footerServices = [
    {label: "ЛОР", href: "/uslugi/lor"},
    {label: "Кардиология", href: "/uslugi/kardiologiya"},
    {label: "Акушерство и гинекология", href: "/uslugi/ginekologiya"},
    {label: "Функциональная диагностика", href: "/uslugi/diagnostika"},
    {label: "УЗИ", href: "/uslugi/uzi"},
    {label: "Неврология", href: "/uslugi/nevrologiya"},
    {label: "Урология", href: "/uslugi/urologiya"},
    {label: "Эндокринология", href: "/uslugi/endokrinologiya"},
] as const;