import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { Stats } from "@/components/stats"
import { CTA } from "@/components/cta"
import { AISection } from "@/components/ai-section"
import { DroneSection } from "@/components/drone-section"
import { BlogHighlights } from "@/components/blog-highlights"
import { getAllPosts } from "@/lib/blog"

export default function HomePage() {
  // getAllPosts() ya devuelve los posts ordenados por fecha (más recientes primero)
  const latestPosts = getAllPosts()
    .slice(0, 5)
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      date: post.date,
      readTime: post.readTime,
      image: post.image || "/placeholder.svg?height=300&width=400",
    }))

  return (
    <main>
      <Hero />
      <Stats />
      <Services />
      <DroneSection />
      <AISection />
      <BlogHighlights posts={latestPosts} />
      <About />
      <CTA />
    </main>
  )
}
