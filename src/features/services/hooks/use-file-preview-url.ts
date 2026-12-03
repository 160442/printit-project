import { useEffect } from 'react'

interface PreviewEntry {
  url: string
  refs: number
  revokeTimer?: ReturnType<typeof setTimeout>
}

const previews = new WeakMap<File, PreviewEntry>()

function getPreview(file: File): PreviewEntry {
  let entry = previews.get(file)
  if (!entry) {
    entry = { url: URL.createObjectURL(file), refs: 0 }
    previews.set(file, entry)
  }
  return entry
}

/**
 * Local preview URL of a `File`. The URL is revoked once no mounted component
 * uses it (image removed, replaced or component unmounted). Revoking is
 * deferred by one tick so React StrictMode's mount → cleanup → mount cycle
 * does not leave a component holding a revoked URL.
 */
export function useFilePreviewUrl(file: File | null): string | null {
  const url = file ? getPreview(file).url : null

  useEffect(() => {
    if (!file) return
    const entry = getPreview(file)
    clearTimeout(entry.revokeTimer)
    entry.refs += 1

    return () => {
      entry.refs -= 1
      if (entry.refs > 0) return
      entry.revokeTimer = setTimeout(() => {
        if (entry.refs > 0) return
        URL.revokeObjectURL(entry.url)
        previews.delete(file)
      }, 0)
    }
  }, [file])

  return url
}
