"use server";

export interface LeadFormData {
    name: string;
    phone: string;
    service?: string;
    comment?: string;
}

function formatMessage(data: LeadFormData): string {
    const lines = [
        "🏥 *Новая заявка — АТЕ Клиник*",
        "",
        `👤 *Имя:* ${data.name}`,
        `📞 *Телефон:* ${data.phone}`,
        `🏥 *Направление:* ${data.service || "Не указано"}`,
    ];
    if (data.comment) lines.push(`💬 *Комментарий:* ${data.comment}`); // ← добавить
    lines.push("", `🕐 ${new Date().toLocaleString("ru-RU", { timeZone: "Europe/Moscow" })}`);
    return lines.join("\n");
}

export async function submitLead(data: LeadFormData): Promise<{ ok: boolean; error?: string }> {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
        // Dev mode — просто логируем
        console.log("[LEAD]", data);
        return {ok: true};
    }

    try {
        const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                chat_id: chatId,
                text: formatMessage(data),
                parse_mode: "Markdown",
            }),
        });

        if (!res.ok) {
            const err = await res.json();
            console.error("[Telegram error]", err);
            return {ok: false, error: "Telegram API error"};
        }

        return {ok: true};
    } catch (e) {
        console.error("[submitLead]", e);
        return {ok: false, error: "Network error"};
    }
}
