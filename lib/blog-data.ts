import { getAllSlugs } from './blog'

// Slugs de los posts ya publicados (los programados con fecha futura quedan afuera).
// Se leen de content/posts en tiempo de build, también para el export estático.
export function getBlogSlugs() {
  return getAllSlugs()
}
