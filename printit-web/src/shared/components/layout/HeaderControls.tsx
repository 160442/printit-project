import { LanguageMenu } from './LanguageMenu'
import { ThemeToggle } from './ThemeToggle'

/**
 * Theme and language controls, shared by every page header (site header and the
 * login / register header). Order matches the design: theme, then language.
 */
export function HeaderControls() {
  return (
    <>
      <ThemeToggle />
      <LanguageMenu />
    </>
  )
}
