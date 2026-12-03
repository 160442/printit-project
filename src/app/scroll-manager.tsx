import { useEffect } from 'react'
import { useLocation } from 'react-router'

/** Scrolls to the #anchor on navigation, or back to the top for a new page. */
export function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return null
}
