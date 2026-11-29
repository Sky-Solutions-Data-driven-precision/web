"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ArrowRight,
  CheckCircle,
  Search,
  PenTool,
  Truck,
  Rocket,
  GraduationCap,
  Database,
  Plane,
  Building2,
  Lightbulb,
} from "lucide-react"
import { useTranslations } from "@/hooks/use-translations"

export default function SolucionesAMedidaPage() {
  const { t } = useTranslations()

  const services = [
    { icon: Search,        key: "assessment"     },
    { icon: PenTool,       key: "design"         },
    { icon: Truck,         key: "logistics"      },
    { icon: Rocket,        key: "implementation" },
    { icon: GraduationCap, key: "training"       },
    { icon: Database,      key: "data"           },
  ]

  const models = [
    { icon: Plane,     key: "own"    },
    { icon: Building2, key: "client" },
  ]

  const steps = ["discovery", "design", "pilot", "scale"]

  const useCases = t("custom.useCases.items") as unknown as string[]

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-cyan-900/20 to-primary/20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full border border-primary/20 mb-6">
                {t("custom.hero.badge")}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {t("custom.hero.title")}
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                {t("custom.hero.description")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contacto">
                  <Button size="lg" className="glow-border text-white hover:text-white w-full sm:w-auto">
                    {t("custom.hero.cta.primary")}
                  </Button>
                </Link>
                <a href="#incluye">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    {t("custom.hero.cta.secondary")}
                  </Button>
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                <img
                  src="/images/soluciones-a-medida.jpg"
                  alt={t("custom.hero.imageAlt")}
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
              {t("custom.positioning.headline")}
            </p>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("custom.positioning.subheadline")}
            </p>
          </div>
        </div>
      </section>

      {/* Qué incluye */}
      <section id="incluye" className="py-20 scroll-mt-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t("custom.services.title")}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("custom.services.description")}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map(({ icon: Icon, key }) => (
              <Card key={key} className="hover:shadow-lg transition-shadow border-border">
                <CardHeader>
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="text-lg">
                    {t(`custom.services.items.${key}.title`)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {t(`custom.services.items.${key}.description`)}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Modalidades: flota propia / flota del cliente */}
      <section className="py-20 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t("custom.models.title")}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("custom.models.description")}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {models.map(({ icon: Icon, key }) => (
              <Card key={key} className="hover:shadow-lg transition-shadow border-2 border-primary/20 hover:border-primary/50">
                <CardHeader>
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">
                    {t(`custom.models.${key}.title`)}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {t(`custom.models.${key}.description`)}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {(t(`custom.models.${key}.points`) as unknown as string[]).map((point, i) => (
                      <div key={i} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{point}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Casos de uso */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t("custom.useCases.title")}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("custom.useCases.description")}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {useCases.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-xl border border-border bg-background hover:border-primary/40 transition-colors"
              >
                <Lightbulb className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proceso */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t("custom.process.title")}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("custom.process.description")}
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
                  {t(`custom.process.steps.${step}.title`)}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(`custom.process.steps.${step}.description`)}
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
            {t("custom.cta.title")}
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            {t("custom.cta.description")}
          </p>
          <Link href="/contacto">
            <Button size="lg" className="glow-border text-white hover:text-white w-full sm:w-auto">
              {t("custom.cta.primary")}
            </Button>
          </Link>
        </div>
      </section>

    </div>
  )
}
