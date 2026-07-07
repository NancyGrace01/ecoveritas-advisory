import { useEffect } from 'react'

export function useSEO({ title, description, canonical }) {
  useEffect(() => {
    // Title
    if (title) {
      document.title = title
    }
    // Description
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc && description) {
      metaDesc.setAttribute('content', description)
    }
    // OG title
    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle && title) ogTitle.setAttribute('content', title)
    // OG description
    const ogDesc = document.querySelector('meta[property="og:description"]')
    if (ogDesc && description) ogDesc.setAttribute('content', description)
    // Canonical
    let link = document.querySelector("link[rel='canonical']")
    if (link && canonical) link.setAttribute('href', canonical)
  }, [title, description, canonical])
}
