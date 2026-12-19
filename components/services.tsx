"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wheat, Leaf, Wind, Microscope, Map, Shield, BadgeCheck, ArrowRight, FileText, Award, Users, Puzzle, Plane, Building2, Truck } from "lucide-react"
import { useTranslations } from "@/hooks/use-translations"
import Link from "next/link"
import Image from "next/image"

export function Services() {
  const { t } = useTranslations()

  const priorityServices = [
    {
      key: "science",
      icon: Microscope,
      href: "/servicios/ciencia",
      colors: {
        bg: "bg-gradient-to-br from-purple-500/10 to-purple-600/5",
        iconBg: "bg-gradient-to-br from-purple-500/20 to-purple-600/10",
        icon: "text-purple-600",
        border: "border-purple-200/50",
        hoverBorder: "hover:border-purple-400/70",
        hoverIconBg: "group-hover:from-purple-500/30 group-hover:to-purple-600/15",
        button: "hover:bg-purple-50 hover:border-purple-300 dark:hover:bg-purple-950/30 dark:hover:border-purple-700"
      }
    },
    {
      key: "topography",
      icon: Map,
      href: "/servicios/topografia",
      colors: {
        bg: "bg-gradient-to-br from-orange-500/10 to-orange-600/5",
        iconBg: "bg-gradient-to-br from-orange-500/20 to-orange-600/10",
        icon: "text-orange-600",
        border: "border-orange-200/50",
        hoverBorder: "hover:border-orange-400/70",
        hoverIconBg: "group-hover:from-orange-500/30 group-hover:to-orange-600/15",
        button: "hover:bg-orange-50 hover:border-orange-300 dark:hover:bg-orange-950/30 dark:hover:border-orange-700"
      }
    }
  ]

  const secondaryServices = [
    {
      key: "agriculture",
      icon: Wheat,
      href: "/servicios/agricultura",
      colors: {
        bg: "bg-gradient-to-br from-green-500/10 to-green-600/5",
        iconBg: "bg-gradient-to-br from-green-500/20 to-green-600/10",
        icon: "text-green-600",
        border: "border-green-200/50",
        hoverBorder: "hover:border-green-400/70",
        hoverIconBg: "group-hover:from-green-500/30 group-hover:to-green-600/15",
        button: "hover:bg-green-50 hover:border-green-300 dark:hover:bg-green-950/30 dark:hover:border-green-700"
      }
    },
    {
      key: "livestock",
      icon: Leaf,
      href: "/servicios/agricultura",
      colors: {
        bg: "bg-gradient-to-br from-green-500/10 to-green-600/5",
        iconBg: "bg-gradient-to-br from-green-500/20 to-green-600/10",
        icon: "text-green-600",
        border: "border-green-200/50",
        hoverBorder: "hover:border-green-400/70",
        hoverIconBg: "group-hover:from-green-500/30 group-hover:to-green-600/15",
        button: "hover:bg-green-50 hover:border-green-300 dark:hover:bg-green-950/30 dark:hover:border-green-700"
      }
    },
    {
      key: "wind",
      icon: Wind,
      href: "/servicios/eolicos",
      colors: {
        bg: "bg-gradient-to-br from-blue-500/10 to-blue-600/5",
        iconBg: "bg-gradient-to-br from-blue-500/20 to-blue-600/10",
        icon: "text-blue-600",
        border: "border-blue-200/50",
        hoverBorder: "hover:border-blue-400/70",
        hoverIconBg: "group-hover:from-blue-500/30 group-hover:to-blue-600/15",
        button: "hover:bg-blue-50 hover:border-blue-300 dark:hover:bg-blue-950/30 dark:hover:border-blue-700"
      }
    },
    {
      key: "security",
      icon: Shield,
      href: "/servicios/seguridad",
      colors: {
        bg: "bg-gradient-to-br from-red-500/10 to-red-600/5",
        iconBg: "bg-gradient-to-br from-red-500/20 to-red-600/10",
        icon: "text-red-600",
        border: "border-red-200/50",
        hoverBorder: "hover:border-red-400/70",
        hoverIconBg: "group-hover:from-red-500/30 group-hover:to-red-600/15",
        button: "hover:bg-red-50 hover:border-red-300 dark:hover:bg-red-950/30 dark:hover:border-red-700"
      }
    }
  ]

  const complianceHighlights = [
    { icon: FileText, key: "moe"   },
    { icon: Award,    key: "ceta"  },
    { icon: Users,    key: "pilot" },
  ]

  const customHighlights = [
    { icon: Plane,     key: "models.own"              },
    { icon: Building2, key: "models.client"           },
    { icon: Truck,     key: "services.items.logistics" },
  ]

  return (
    <section id="services-section" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 to-white dark:from-slate-900/50 dark:to-background" />

      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-blue-600 to-primary bg-clip-text text-transparent">
            {t("services.title")}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{t("services.description")}</p>
        </div>

        {/* Imagen aérea propia */}
        <div className="relative w-full h-56 md:h-72 lg:h-80 rounded-2xl overflow-hidden mb-12 shadow-xl">
          <Image
            src="/images/propias/aerea-pueblo-campo-3.jpg"
            alt={t("services.imageAlt")}
            fill
            sizes="(min-width: 1400px) 1400px, 100vw"
            className="object-cover object-[50%_32%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <p className="absolute bottom-4 left-5 text-sm text-white/90 font-medium drop-shadow">
            {t("services.imageCaption")}
          </p>
        </div>

        {/* Servicios prioritarios */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {priorityServices.map((service) => {
            const Icon = service.icon
            const colors = service.colors
            return (
              <Card
                key={service.key}
                className={`group hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border-2 ${colors.bg} ${colors.border} ${colors.hoverBorder} hover:shadow-current/20`}
              >
                <CardHeader className="relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-current/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className={`w-20 h-20 ${colors.iconBg} ${colors.hoverIconBg} rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon className={`h-10 w-10 ${colors.icon} transition-transform duration-500 group-hover:scale-110`} />
                  </div>
                  <CardTitle className="text-2xl md:text-3xl mb-4 group-hover:text-primary transition-colors duration-300">
                    {t(`services.${service.key}.title`)}
                  </CardTitle>
                  <CardDescription className="text-base md:text-lg leading-relaxed">
                    {t(`services.${service.key}.description`)}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={service.href}>
                    <Button size="lg" variant="outline" className={`w-full dynamic-border bg-transparent transition-all duration-300 text-base ${colors.button}`}>
                      {t("common.learnMore")}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Separador */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          <span className="px-4 text-sm text-muted-foreground font-medium">Otros servicios</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        {/* Servicios secundarios */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {secondaryServices.map((service) => {
            const Icon = service.icon
            const colors = service.colors
            return (
              <Card
                key={service.key}
                className={`group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-2 ${colors.bg} ${colors.border} ${colors.hoverBorder} hover:shadow-current/20`}
              >
                <CardHeader className="relative pb-3">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-current/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className={`w-14 h-14 ${colors.iconBg} ${colors.hoverIconBg} rounded-xl flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon className={`h-7 w-7 ${colors.icon} transition-transform duration-500 group-hover:scale-110`} />
                  </div>
                  <CardTitle className="text-lg mb-2 group-hover:text-primary transition-colors duration-300">
                    {t(`services.${service.key}.title`)}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed line-clamp-3">
                    {t(`services.${service.key}.description`)}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Link href={service.href}>
                    <Button size="sm" variant="outline" className={`w-full dynamic-border bg-transparent transition-all duration-300 text-sm ${colors.button}`}>
                      {t("common.learnMore")}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Separador soluciones a medida */}
        <div className="flex items-center justify-center mb-10">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          <span className="px-4 text-sm text-muted-foreground font-medium">Proyectos especiales</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        {/* Card soluciones a medida */}
        <div className="relative rounded-2xl border-2 border-cyan-500/30 bg-gradient-to-br from-cyan-500/5 via-primary/5 to-cyan-500/5 p-8 md:p-10 overflow-hidden group hover:border-cyan-500/60 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500 mb-12">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-colors duration-500" />

          <div className="relative grid lg:grid-cols-2 gap-8 items-center">
            {/* Highlights */}
            <div className="space-y-3 order-2 lg:order-1">
              {customHighlights.map(({ icon: Icon, key }) => (
                <div
                  key={key}
                  className="flex items-start gap-4 p-4 rounded-xl bg-background/60 border border-border/60 backdrop-blur-sm hover:border-cyan-500/30 transition-colors duration-300"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="h-5 w-5 text-cyan-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground">
                      {t(`custom.${key}.title`)}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed line-clamp-2">
                      {t(`custom.${key}.description`)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Texto */}
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-cyan-500/20">
                <Puzzle className="h-3.5 w-3.5" />
                {t("services.custom.badge")}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                {t("services.custom.title")}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {t("services.custom.description")}
              </p>
              <Link href="/servicios/soluciones-a-medida">
                <Button size="lg" className="glow-border text-white hover:text-white inline-flex items-center gap-2">
                  {t("common.learnMore")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Separador B2B */}
        <div className="flex items-center justify-center mb-10">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          <span className="px-4 text-sm text-muted-foreground font-medium">Para operadores del sector</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        {/* Card compliance destacada */}
        <div className="relative rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-primary/5 via-blue-600/5 to-primary/5 p-8 md:p-10 overflow-hidden group hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500">

          {/* Fondo decorativo */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-blue-600/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors duration-500" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl group-hover:bg-blue-600/20 transition-colors duration-500" />

          <div className="relative grid lg:grid-cols-2 gap-8 items-center">

            {/* Texto */}
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-primary/20">
                <BadgeCheck className="h-3.5 w-3.5" />
                {t("services.compliance.badge")}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                {t("services.compliance.title")}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {t("services.compliance.description")}
              </p>
              <Link href="/servicios/compliance">
                <Button size="lg" className="glow-border text-white hover:text-white inline-flex items-center gap-2">
                  {t("common.learnMore")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* Highlights */}
            <div className="space-y-3">
              {complianceHighlights.map(({ icon: Icon, key }) => (
                <div
                  key={key}
                  className="flex items-start gap-4 p-4 rounded-xl bg-background/60 border border-border/60 backdrop-blur-sm hover:border-primary/30 transition-colors duration-300"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-blue-600/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground">
                      {t(`compliance.services.items.${key}.title`)}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed line-clamp-2">
                      {t(`compliance.services.items.${key}.description`)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Elementos decorativos generales */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-to-br from-green-400/10 to-blue-400/10 rounded-full blur-xl animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-br from-orange-400/5 to-red-400/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: "4s" }} />
      </div>
    </section>
  )
}