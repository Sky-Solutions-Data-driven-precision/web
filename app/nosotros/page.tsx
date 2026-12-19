"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BadgeCheck } from "lucide-react"
import { useTranslations } from "@/hooks/use-translations"

export default function NosotrosPage() {
  const { t } = useTranslations()
  
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("aboutPage.header.title")}</h1>
          <p className="text-xl text-muted-foreground">{t("aboutPage.header.subtitle")}</p>
        </div>

        {/* Imagen principal */}
        <div className="relative w-full h-[400px] rounded-lg overflow-hidden mb-16">
          <Image
            src="/images/propias/operador-camioneta-campo.jpg"
            alt={t("aboutPage.image.alt")}
            fill
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="object-cover object-[70%_50%]"
            priority
          />
        </div>

        {/* Contenido */}
        <div className="space-y-12">
          {/* Quiénes somos */}
          <section>
            <h2 className="text-3xl font-bold mb-6">{t("aboutPage.whoWeAre.title")}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("aboutPage.whoWeAre.content")}
            </p>
          </section>

          {/* Liderazgo */}
          <section className="border rounded-lg p-8 flex flex-col md:flex-row gap-6 md:items-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center flex-shrink-0 mx-auto md:mx-0">
              <BadgeCheck className="h-9 w-9 text-primary" />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-2">{t("aboutPage.leadership.title")}</h2>
              <p className="text-xl font-semibold">Patricio Pantaleo</p>
              <p className="text-sm text-muted-foreground mb-4">{t("aboutPage.leadership.role")}</p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                {t("aboutPage.leadership.content")}
              </p>
              {t("aboutPage.leadership.bio").split("\n\n").map((paragraph: string, i: number) => (
                <p key={i} className="text-muted-foreground leading-relaxed mb-4">
                  {paragraph}
                </p>
              ))}
              <Link
                href="/servicios/compliance"
                className="inline-flex items-center gap-1.5 text-primary font-medium hover:underline"
              >
                {t("aboutPage.leadership.cta")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* Nuestra Especialización */}
          <section className="bg-muted/50 rounded-lg p-8 grid md:grid-cols-[1fr_280px] lg:grid-cols-[1fr_340px] gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">{t("aboutPage.specialization.title")}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                {t("aboutPage.specialization.paragraph1")}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t("aboutPage.specialization.paragraph2")}
              </p>
            </div>
            <div className="relative aspect-[4/5] w-full max-w-sm mx-auto rounded-lg overflow-hidden shadow-md">
              <Image
                src="/images/propias/operador-control-dron.jpg"
                alt={t("aboutPage.specialization.imageAlt")}
                fill
                sizes="(min-width: 1024px) 340px, (min-width: 768px) 280px, 100vw"
                className="object-cover"
              />
            </div>
          </section>

          {/* Certificaciones */}
          <section>
            <h2 className="text-3xl font-bold mb-6">{t("aboutPage.certifications.title")}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3">{t("aboutPage.certifications.anac.title")}</h3>
                <p className="text-muted-foreground">
                  {t("aboutPage.certifications.anac.description")}
                </p>
              </div>
              <div className="border rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3">{t("aboutPage.certifications.regulations.title")}</h3>
                <p className="text-muted-foreground">
                  {t("aboutPage.certifications.regulations.description")}
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}