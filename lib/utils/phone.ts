/**
 * Форматирует строку цифр в маску +7 (000) 000-00-00
 */
export function formatPhone(value: string): string {
    const digits = value.replace(/\D/g, "").slice(0, 11);

    if (!digits) return "";

    // Нормализуем: 8xxx → 7xxx, 9xxx → 79xxx
    let normalized = digits;
    if (digits[0] === "8") normalized = "7" + digits.slice(1);
    if (digits[0] === "9") normalized = "7" + digits;

    const d = normalized.slice(0, 11);

    if (d.length <= 1)
        return "+7";
    if (d.length <= 4)
        return `+7 (${d.slice(1)}`;
    if (d.length <= 7)
        return `+7 (${d.slice(1, 4)}) ${d.slice(4)}`;
    if (d.length <= 9)
        return `+7 (${d.slice(1, 4)}) ${d.slice(4, 7)}-${d.slice(7)}`;

    return `+7 (${d.slice(1, 4)}) ${d.slice(4, 7)}-${d.slice(7, 9)}-${d.slice(9, 11)}`;
}

/**
 * Обработчик onChange для input[type=tel]
 * Разрешает только цифры + служебные клавиши, форматирует на лету
 */
export function handlePhoneChange(
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string) => void
) {
    setter(formatPhone(e.target.value));
}

/**
 * Проверяет что номер полностью введен (11 цифр)
 */
export function isPhoneComplete(value: string): boolean {
    return value.replace(/\D/g, "").length === 11;
}
