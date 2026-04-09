"use client";

import { useState } from "react";
import { toast } from "sonner";
import { submitLead } from "@/services/leads";
import { formatPhone, isPhoneComplete } from "@/lib/utils/phone";

export interface LeadFormState {
  phone: string;
  symptom: string;
}

export function useLeadForm() {
  const [form, setForm] = useState<LeadFormState>({ phone: "", symptom: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function setPhone(raw: string) {
    setForm((prev) =>
        ({ ...prev, phone: formatPhone(raw) }));
  }

  function setSymptom(val: string) {
    setForm((prev) =>
        ({ ...prev, symptom: val }));
  }

  function reset() {
    setForm({ phone: "", symptom: "" });
    setSubmitted(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!isPhoneComplete(form.phone)) {
      toast.error("Введите номер телефона полностью");
      return;
    }

    setLoading(true);
    const result = await submitLead({
      name: "—",
      phone: form.phone,
      service: form.symptom || "Не указано",
    });

    if (result.ok) {
      setSubmitted(true);
    } else {
      toast.error("Ошибка отправки. Позвоните нам напрямую.");
    }
    setLoading(false);
  }

  return { form, loading, submitted, setPhone, setSymptom, handleSubmit, reset };
}
