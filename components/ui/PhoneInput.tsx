"use client";

import {formatPhone} from "@/lib/utils";

interface PhoneInputProps {
    value: string;
    onChange: (val: string) => void;
    className?: string;
}

export function PhoneInput({value, onChange, className}: PhoneInputProps) {
    function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
        const serviceKeys = [
            "Backspace", "Delete", "Tab", "Escape", "Enter",
            "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown",
            "Home", "End",
        ];
        if (serviceKeys.includes(e.key) || e.ctrlKey || e.metaKey) return;
        if (!/^\d$/.test(e.key)) e.preventDefault();
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        onChange(formatPhone(e.target.value));
    }

    function handleFocus(e: React.FocusEvent<HTMLInputElement>) {
        const len = e.target.value.length;
        setTimeout(() => e.target.setSelectionRange(len, len), 0);
    }

    return (
        <input
            type="tel"
            inputMode="numeric"
            placeholder="+7 (___) ___-__-__"
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onFocus={handleFocus}
            className={className}
            aria-label="Телефон"
            autoComplete="tel"
        />
    );
}