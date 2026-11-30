import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { marked } from 'marked'

const postsDirectory = path.join(process.cwd(), 'content/posts')
const publicDirectory = path.join(process.cwd(), 'public')
const DEFAULT_POST_IMAGE = '/images/drone-blog.jpg'

// Fecha de hoy (YYYY-MM-DD) en hora de Argentina.
function todayInArgentina(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Argentina/Buenos_Aires',
  }).format(new Date())
}

// Un post con fecha futura queda programado: no se publica hasta ese día.
// BLOG_PREVIEW=1 muestra también los programados (útil en desarrollo).
export function isPublished(date: string | undefined): boolean {
  if (process.env.BLOG_PREVIEW === '1') return true
  if (!date) return true
  return date.slice(0, 10) <= todayInArgentina()
}

// Si la imagen del post todavía no está en /public, usa la imagen por defecto.
function resolveImage(image: unknown): string {
  if (typeof image !== 'string' || !image) return DEFAULT_POST_IMAGE
  if (/^https?:\/\//.test(image)) return image
  return fs.existsSync(path.join(publicDirectory, image)) ? image : DEFAULT_POST_IMAGE
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  author: string
  authorBio?: string
  date: string
  readTime: string
  tags: string[]
  image?: string
}

// Configurar marked para mejores estilos
marked.setOptions({
  breaks: true,
  gfm: true,
})

// Los enlaces del contenido abren en una pestaña nueva (salvo anclas internas)
marked.use({
  renderer: {
    link(href: string, title: string | null | undefined, text: string) {
      const titleAttr = title ? ` title="${title}"` : ''
      if (href.startsWith('#')) return `<a href="${href}"${titleAttr}>${text}</a>`
      return `<a href="${href}"${titleAttr} target="_blank" rel="noopener noreferrer">${text}</a>`
    },
  },
})

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(postsDirectory)
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '')
      const fullPath = path.join(postsDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data, content } = matter(fileContents)

      // Convertir Markdown a HTML
      const htmlContent = marked(content)

      return {
        slug,
        content: htmlContent,
        ...data,
        image: resolveImage(data.image),
      } as BlogPost
    })
    .filter((post) => isPublished(post.date))

  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getPostBySlug(slug: string): BlogPost | null {
  try {
    if (!fs.existsSync(postsDirectory)) {
      return null
    }

    const fullPath = path.join(postsDirectory, `${slug}.md`)
    if (!fs.existsSync(fullPath)) {
      return null
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)
    if (!isPublished(data.date)) {
      return null
    }

    // Convertir Markdown a HTML
    const htmlContent = marked(content)

    return {
      slug,
      content: htmlContent,
      ...data,
      image: resolveImage(data.image),
    } as BlogPost
  } catch (error) {
    console.error('Error reading post:', error)
    return null
  }
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  return getAllPosts().map((post) => post.slug)
}