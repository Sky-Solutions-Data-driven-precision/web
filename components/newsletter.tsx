"use client"

import { useState } from "react"
import { Mail, Loader2, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { useTranslations } from "@/hooks/use-translations"

// Formulario de suscripción de Brevo (lista "Newsletter blog", con doble opt-in).
// Es un endpoint público: no expone ninguna clave de API.
const BREVO_FORM_URL =
  "https://cce6c657.sibforms.com/serve/MUIFALjHorL1b_29UkhoJL2zQLtLie1YuD2bzXQqYdNh8iMlFtRAbEnyqXG1mrUQB8Y_-2ug1pruKxDHZ8oHchdqg7waiuqspN6x3E6kAOeUglu0z0eutxnzUzn8q2gblqtG7m8UFscmP5HxT5iyy4mesx_nrjovyjol2T4GL_O3nF7oih6O8E4lNgemty30rcO6PKTbimFKumkL3A=="

// reCAPTCHA v3 del formulario de Brevo (el formulario lo exige)
const RECAPTCHA_SITE_KEY = "6Lc-QzkuAAAAANjQGIj0zhKU56-7M6eEeEevyv0R"

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void
      execute: (siteKey: string, options: { action: string }) => Promise<string>
    }
  }
}

let recaptchaPromise: Promise<void> | null = null

function loadRecaptcha(): Promise<void> {
  if (recaptchaPromise) return recaptchaPromise
  recaptchaPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script")
    script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`
    script.async = true
    script.onload = () => window.grecaptcha!.ready(() => resolve())
    script.onerror = () => {
      recaptchaPromise = null
      reject(new Error("recaptcha"))
    }
    document.head.appendChild(script)
  })
  return recaptchaPromise
}

async function getRecaptchaToken(): Promise<string> {
  await loadRecaptcha()
  return window.grecaptcha!.execute(RECAPTCHA_SITE_KEY, { action: "submit" })
}

type Status = "idle" | "loading" | "success" | "error"

interface NewsletterProps {
  variant?: "card" | "compact"
}

export function Newsletter({ variant = "card" }: NewsletterProps) {
  const { t, language } = useTranslations()
  const [email, setEmail] = useState("")
  const [consent, setConsent] = useState(false)
  const [honeypot, setHoneypot] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [error, setError] = useState("")

  const idPrefix = `newsletter-${variant}`

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t("newsletter.errors.email"))
      return
    }
    if (!consent) {
      setError(t("newsletter.errors.consent"))
      return
    }

    setStatus("loading")
    let token = ""
    try {
      token = await getRecaptchaToken()
    } catch {
      setStatus("error")
      setError(t("newsletter.errors.generic"))
      return
    }

    const body = new FormData()
    body.append("EMAIL", email)
    body.append("OPT_IN", "1")
    body.append("email_address_check", honeypot)
    body.append("locale", language === "en" ? "en" : "es")
    body.append("g-recaptcha-response", token)

    try {
      const res = await fetch(`${BREVO_FORM_URL}?isAjax=1`, { method: "POST", body })
      const data = await res.json().catch(() => null)
      if (!res.ok || !data?.success) throw new Error("brevo")
      setStatus("success")
      setEmail("")
      setConsent(false)
    } catch {
      setStatus("error")
      setError(t("newsletter.errors.generic"))
    }
  }

  const isCard = variant === "card"
  const wrapperClass = isCard
    ? "mt-8 rounded-xl border border-primary/30 bg-primary/5 p-6"
    : "mx-auto max-w-xl text-center"

  if (status === "success") {
    return (
      <div className={wrapperClass}>
        <div className={`flex items-start gap-3 ${isCard ? "" : "justify-center text-left"}`}>
          <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">{t("newsletter.success.title")}</p>
            <p className="text-sm text-muted-foreground">{t("newsletter.success.description")}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={wrapperClass}>
      <div className={`flex items-center gap-2 mb-2 ${isCard ? "" : "justify-center"}`}>
        <Mail className="h-5 w-5 text-primary" />
        <h3 className="font-semibold">{t("newsletter.title")}</h3>
      </div>
      <p className="text-sm text-muted-foreground mb-4">{t("newsletter.description")}</p>

      <form onSubmit={handleSubmit} onFocus={() => loadRecaptcha().catch(() => {})} noValidate className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-2">
          <Label htmlFor={`${idPrefix}-email`} className="sr-only">
            {t("newsletter.placeholder")}
          </Label>
          <Input
            id={`${idPrefix}-email`}
            type="email"
            autoComplete="email"
            placeholder={t("newsletter.placeholder")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={status === "loading"}
            className="flex-1"
          />
          <Button
            type="submit"
            disabled={status === "loading"}
            className="glow-border text-white hover:text-white"
          >
            {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : t("newsletter.button")}
          </Button>
        </div>

        {/* Honeypot anti-spam de Brevo: debe quedar vacío */}
        <input
          type="text"
          name="email_address_check"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="flex items-start gap-2 text-left">
          <Checkbox
            id={`${idPrefix}-consent`}
            checked={consent}
            onCheckedChange={(checked) => setConsent(!!checked)}
            className="mt-0.5"
          />
          <Label htmlFor={`${idPrefix}-consent`} className="text-xs leading-relaxed text-muted-foreground font-normal">
            {t("newsletter.consent")}
          </Label>
        </div>

        {error && <p className="text-sm text-red-500" role="alert">{error}</p>}
      </form>
    </div>
  )
}
