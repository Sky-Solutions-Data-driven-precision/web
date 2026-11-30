"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  CheckCircle,
  FileText,
  Shield,
  Award,
  Users,
  ClipboardList,
  Handshake,
  ArrowRight,
  Building2,
  BookOpen,
  ExternalLink,
  BadgeCheck,
  RefreshCw,
} from "lucide-react"
import { useTranslations } from "@/hooks/use-translations"

const ANAC_VERIFICATION_URL =
  "https://consultas-publicas.anac.gob.ar/verificacion-personal-aeronautico?nrodocumento=32369090&apellido=Pantaleo&nombre=Patricio"

export default function CompliancePage() {
  const { t } = useTranslations()

  const services = [
    { icon: ClipboardList, key: "audit",    tag: null },
    { icon: FileText,      key: "moe",      tag: null },
    { icon: Award,         key: "ceta",     tag: null },
    { icon: Users,         key: "pilot",    tag: "Pilot-as-a-Service" },
    { icon: Shield,        key: "registry", tag: null },
    { icon: RefreshCw,     key: "renewals", tag: null },
  ]

  const clientProfiles = [
    { icon: Building2, key: "agro"       },
    { icon: Handshake, key: "inspection" },
    { icon: BookOpen,  key: "media"      },
  ]

  const steps = ["diagnosis", "planning", "execution", "followup"]

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900/20 to-primary/20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              {/* Dos badges: concepto ES e EN */}
              <div className="flex flex-wrap gap-2 mb-6">
                <div className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full border border-primary/20">
                  {t("compliance.hero.badge")}
                </div>
                <div className="inline-block bg-primary/5 text-primary/70 text-sm font-medium px-4 py-1.5 rounded-full border border-primary/10">
                  UAS Compliance Services
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {t("compliance.hero.title")}
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                {t("compliance.hero.description")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contacto">
                  <Button size="lg" className="glow-border text-white hover:text-white w-full sm:w-auto">
                    {t("compliance.hero.cta.primary")}
                  </Button>
                </Link>
                <Link href="/">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    {t("compliance.hero.cta.secondary")}
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                <img
                  src="/images/compliance-rpa.jpg"
                  alt={t("compliance.hero.imageAlt")}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Positioning */}
      <section className="py-16 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-2xl md:text-3xl font-semibold leading-relaxed text-foreground">
              {t("compliance.positioning.headline")}
            </p>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("compliance.positioning.subheadline")}
            </p>
          </div>
        </div>
      </section>

      {/* Services — 6 cards en grid 2x3 */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t("compliance.services.title")}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("compliance.services.description")}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map(({ icon: Icon, key, tag }) => (
              <Card key={key} className="hover:shadow-lg transition-shadow border-border relative">
                {/* Tag opcional (Pilot-as-a-Service) */}
                {tag && (
                  <div className="absolute top-4 right-4">
                    <span className="inline-block bg-primary text-primary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wide">
                      {tag}
                    </span>
                  </div>
                )}
                <CardHeader>
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="text-lg">
                    {t(`compliance.services.items.${key}.title`)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {t(`compliance.services.items.${key}.description`)}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Piloto responsable */}
      <section className="py-16 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <BadgeCheck className="h-7 w-7 text-primary flex-shrink-0" />
              <h2 className="text-2xl md:text-3xl font-bold">
                {t("compliance.pilot.title")}
              </h2>
            </div>

            <div className="bg-background rounded-xl border border-border p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6">
              {/* Avatar */}
              <div className="w-20 h-20 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center flex-shrink-0 mx-auto md:mx-0">
                <Users className="h-9 w-9 text-primary" />
              </div>

              {/* Nombre y badges */}
              <div className="flex-1 text-center md:text-left">
                <p className="text-xl font-semibold">Patricio Pantaleo</p>
                <p className="text-muted-foreground text-sm mt-1">
                  {t("compliance.pilot.role")}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 justify-center md:justify-start">
                  <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full border border-primary/20">
                    <CheckCircle className="h-3.5 w-3.5" />
                    {t("compliance.pilot.badge.anac")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full border border-primary/20">
                    <CheckCircle className="h-3.5 w-3.5" />
                    {t("compliance.pilot.badge.cma")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full border border-primary/20">
                    <CheckCircle className="h-3.5 w-3.5" />
                    {t("compliance.pilot.badge.license")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                    Pilot-as-a-Service
                  </span>
                </div>
              </div>

              {/* Verificación ANAC */}
              <div className="flex-shrink-0 flex flex-col items-center md:items-end gap-2 text-center md:text-right">
                <p className="text-xs text-muted-foreground max-w-[180px]">
                  {t("compliance.pilot.verify.label")}
                </p>
                <a
                  href={ANAC_VERIFICATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground text-sm font-semibold px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                >
                  {t("compliance.pilot.verify.cta")}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            <p className="text-xs text-muted-foreground mt-4 text-center">
              {t("compliance.pilot.disclaimer")}
            </p>
          </div>
        </div>
      </section>

      {/* Who is this for */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t("compliance.clients.title")}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("compliance.clients.description")}
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {clientProfiles.map(({ icon: Icon, key }) => (
              <Card key={key} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">
                    {t(`compliance.clients.profiles.${key}.title`)}
                  </CardTitle>
                  <CardDescription>
                    {t(`compliance.clients.profiles.${key}.description`)}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {(t(`compliance.clients.profiles.${key}.needs`) as unknown as string[]).map(
                      (need: string, i: number) => (
                        <div key={i} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{need}</span>
                        </div>
                      )
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t("compliance.process.title")}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("compliance.process.description")}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div key={step} className="relative flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg mb-4 z-10">
                  {index + 1}
                </div>
                {index < steps.length - 1 && (
                  <ArrowRight className="absolute top-3 -right-3 h-6 w-6 text-primary/40 hidden lg:block" />
                )}
                <h3 className="font-semibold text-lg mb-2">
                  {t(`compliance.process.steps.${step}.title`)}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(`compliance.process.steps.${step}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t("compliance.cta.title")}
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            {t("compliance.cta.description")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacto">
              <Button size="lg" className="glow-border text-white hover:text-white w-full sm:w-auto">
                {t("compliance.cta.primary")}
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
              asChild
            >
              <a href="https://wa.me/5493517660102" target="_blank" rel="noopener noreferrer">
                {t("compliance.cta.secondary")}
              </a>
            </Button>
          </div>
        </div>
      </section>

    </div>
  )
}