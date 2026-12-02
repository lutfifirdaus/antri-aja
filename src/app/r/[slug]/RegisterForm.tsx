"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";
import styles from "./register.module.css";

type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const MESSAGES: Record<string, string> = {
  invalid_name: "Isi nama Anda.",
  invalid_phone: "Nomor HP terlalu panjang. Periksa lagi nomornya.",
  invalid_body: "Data tidak terbaca. Muat ulang halaman, lalu coba lagi.",
  closed: "Pendaftaran ditutup. Tanyakan ke penyelenggara acara.",
  full: "Kuota penuh. Tanyakan ke penyelenggara acara.",
  not_found: "Acara tidak ditemukan. Minta tautan yang benar ke penyelenggara.",
  captcha_failed: "Verifikasi gagal. Coba lagi.",
  captcha_unavailable: "Verifikasi belum bisa dilakukan. Coba lagi sebentar lagi.",
};

export function RegisterForm({ slug, siteKey }: { slug: string; siteKey: string }) {
  const router = useRouter();
  const widgetEl = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const nameEl = useRef<HTMLInputElement>(null);
  const [token, setToken] = useState("");
  const [widgetError, setWidgetError] = useState(false);
  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const renderWidget = useCallback(() => {
    if (widgetId.current || !widgetEl.current || !window.turnstile) return;
    widgetId.current = window.turnstile.render(widgetEl.current, {
      sitekey: siteKey,
      language: "id",
      callback: (t: string) => {
        setToken(t);
        setWidgetError(false);
      },
      "expired-callback": () => setToken(""),
      "error-callback": () => {
        setToken("");
        setWidgetError(true);
      },
    });
  }, [siteKey]);

  // The script may already be on the page when this form mounts again.
  useEffect(renderWidget, [renderWidget]);

  function resetWidget() {
    setToken("");
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();

    setFormError("");
    setPhoneError("");
    if (!name) {
      setNameError(MESSAGES.invalid_name);
      nameEl.current?.focus();
      return;
    }
    setNameError("");
    if (!token) {
      setFormError(
        widgetError
          ? "Verifikasi tidak bisa dimuat. Muat ulang halaman, lalu coba lagi."
          : "Tunggu sampai verifikasi selesai, lalu tekan Daftar lagi.",
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`/api/events/${encodeURIComponent(slug)}/register`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, phone: phone || undefined, turnstileToken: token }),
      });
      const body = (await res.json().catch(() => ({}))) as { token?: string; duplicatePhone?: boolean; error?: string };
      if (res.status === 201 && body.token) {
        router.push(`/t/${encodeURIComponent(body.token)}${body.duplicatePhone ? "?dup=1" : ""}`);
        return;
      }
      if (body.error === "invalid_phone") setPhoneError(MESSAGES.invalid_phone);
      else setFormError(MESSAGES[body.error ?? ""] ?? "Pendaftaran gagal. Coba lagi.");
      if (body.error === "closed" || body.error === "full") router.refresh();
    } catch {
      setFormError("Tidak bisa terhubung. Periksa sinyal Anda, lalu coba lagi.");
    }
    // Turnstile tokens are single-use: always ask for a fresh one after a failed attempt.
    resetWidget();
    setSubmitting(false);
  }

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={renderWidget}
        onError={() => setWidgetError(true)}
      />
      <form className={styles.form} onSubmit={onSubmit} noValidate aria-busy={submitting}>
        <div className="field">
          <label htmlFor="name">Nama</label>
          <input
            ref={nameEl}
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={120}
            required
            aria-invalid={nameError ? true : undefined}
            aria-describedby={nameError ? "name-error" : undefined}
          />
          {nameError && (
            <p id="name-error" className="field-error">
              {nameError}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="phone">Nomor HP (boleh dikosongkan)</label>
          <input
            id="phone"
            name="phone"
            type="text"
            inputMode="tel"
            autoComplete="tel"
            maxLength={32}
            aria-invalid={phoneError ? true : undefined}
            aria-describedby={phoneError ? "phone-error" : undefined}
          />
          {phoneError && (
            <p id="phone-error" className="field-error">
              {phoneError}
            </p>
          )}
        </div>
        <div ref={widgetEl} className={styles.widget} />
        {formError && (
          <p className="notice error" role="alert">
            {formError}
          </p>
        )}
        <button type="submit" className={`btn ${styles.submit}`} disabled={submitting}>
          {submitting ? "Mendaftar…" : "Daftar"}
        </button>
      </form>
    </>
  );
}
