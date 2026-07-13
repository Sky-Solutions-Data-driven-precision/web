"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowRight, ArrowUpRight } from "lucide-react"
import { useTranslations } from "@/hooks/use-translations"
import { useIsMobile } from "@/hooks/use-mobile"

export interface BlogHighlightPost {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  readTime: string
  image?: string
}

interface BlogHighlightsProps {
  posts: BlogHighlightPost[]
}

export function BlogHighlights({ posts }: BlogHighlightsProps) {
  const { t } = useTranslations()
  const isMobile = useIsMobile()

  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [translateX, setTranslateX] = useState(0)
  const [sectionHeight, setSectionHeight] = useState<number | undefined>(undefined)
  const [progress, setProgress] = useState(0)

  // Pinned horizontal scroll — solo en desktop. En mobile usamos scroll táctil nativo.
  useEffect(() => {
    if (isMobile) {
      setSectionHeight(undefined)
      setTranslateX(0)
      setProgress(0)
      return
    }

    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    let maxTranslate = 0

    const measure = () => {
      maxTranslate = Math.max(0, track.scrollWidth - window.innerWidth)
      // La altura de la sección define cuánto scroll vertical se traduce en horizontal.
      setSectionHeight(maxTranslate + window.innerHeight)
    }

    const update = () => {
      const scrollable = section.offsetHeight - window.innerHeight
      if (scrollable <= 0) {
        setTranslateX(0)
        setProgress(0)
        return
      }
      const p = Math.min(Math.max(-section.getBoundingClientRect().top / scrollable, 0), 1)
      setProgress(p)
      setTranslateX(p * maxTranslate)
    }

    measure()
    update()

    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", measure)
    const ro = new ResizeObserver(() => {
      measure()
      update()
    })
    ro.observe(track)

    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", measure)
      ro.disconnect()
    }
  }, [isMobile, posts.length])

  if (!posts || posts.length === 0) return null

  const Header = (
    <div className="px-6 md:px-10 lg:px-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
            <span className="h-px w-8 bg-primary/60" />
            {t("blog.highlights.eyebrow")}
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary via-blue-600 to-primary bg-clip-text text-transparent">
            {t("blog.highlights.title")}
          </h2>
          <p className="mt-3 text-base md:text-lg text-muted-foreground">
            {t("blog.highlights.subtitle")}
          </p>
        </div>
        <Link href="/blog" className="hidden md:block shrink-0">
          <Button variant="outline" className="dynamic-border bg-transparent gap-2">
            {t("blog.highlights.viewAll")}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  )

  const Cards = posts.map((post) => (
    <article
      key={post.slug}
      className="group relative flex w-[78vw] sm:w-[360px] lg:w-[400px] shrink-0 flex-col overflow-hidden rounded-2xl border-2 border-border/60 bg-card shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10"
    >
      <Link href={`/blog/${post.slug}`} className="flex h-full flex-col">
        {/* Imagen */}
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          {post.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.image}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/10 to-blue-600/5 text-muted-foreground">
              Sky Solutions
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <Badge className="absolute left-4 top-4 bg-primary/90 text-white backdrop-blur-sm">
            {post.category}
          </Badge>
        </div>

        {/* Contenido */}
        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {post.date}
            </span>
            {post.readTime && (
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            )}
          </div>

          <h3 className="mb-3 text-xl font-bold leading-snug transition-colors duration-300 group-hover:text-primary line-clamp-2">
            {post.title}
          </h3>
          <p className="mb-5 text-sm leading-relaxed text-muted-foreground line-clamp-3">
            {post.excerpt}
          </p>

          <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary">
            {t("blog.highlights.read")}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </article>
  ))

  // Tarjeta final "ver todas"
  const ViewAllCard = (
    <Link
      key="view-all"
      href="/blog"
      className="group relative flex w-[78vw] sm:w-[300px] shrink-0 flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-primary/40 bg-gradient-to-br from-primary/5 to-blue-600/5 p-8 text-center transition-all duration-500 hover:-translate-y-2 hover:border-primary/70 hover:shadow-xl"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 transition-transform duration-500 group-hover:scale-110">
        <ArrowRight className="h-6 w-6 text-primary" />
      </div>
      <span className="text-lg font-bold text-foreground">{t("blog.highlights.viewAll")}</span>
    </Link>
  )

  // ---------- MOBILE: scroll horizontal táctil nativo con snap ----------
  if (isMobile) {
    return (
      <section className="relative overflow-hidden py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/50 to-transparent dark:via-slate-900/30" />
        <div className="relative">
          {Header}
          <div
            className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {posts.map((post, i) => (
              <div key={post.slug} className="snap-start">
                {Cards[i]}
              </div>
            ))}
            <div className="snap-start">{ViewAllCard}</div>
          </div>
          <div className="px-6">
            <Link href="/blog">
              <Button variant="outline" className="dynamic-border w-full bg-transparent gap-2">
                {t("blog.highlights.viewAll")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    )
  }

  // ---------- DESKTOP: pinned horizontal scroll ----------
  return (
    <section ref={sectionRef} style={{ height: sectionHeight }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/40 to-transparent dark:via-slate-900/20" />

        <div className="relative">
          {Header}

          {/* Track horizontal */}
          <div
            ref={trackRef}
            className="mt-10 flex items-stretch gap-8 pl-6 pr-6 md:pl-10 lg:pl-16 will-change-transform"
            style={{ transform: `translate3d(-${translateX}px, 0, 0)` }}
          >
            {Cards}
            {ViewAllCard}
          </div>

          {/* Barra de progreso */}
          <div className="mt-10 px-6 md:px-10 lg:px-16">
            <div className="flex items-center gap-4">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-border">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-blue-600 transition-[width] duration-75"
                  style={{ width: `${Math.max(6, progress * 100)}%` }}
                />
              </div>
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {t("blog.highlights.scrollHint")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
