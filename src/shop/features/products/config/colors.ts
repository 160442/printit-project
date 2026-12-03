/** Swatch colours for the colour names used in the library (fallback: neutral grey-blue). */
const SWATCHES: Record<string, string> = {
  أصفر: '#ffcd0a',
  أسود: '#1f1a24',
  رمادي: '#8b8f9a',
  طيني: '#b8664a',
  زيتي: '#7a8450',
  عاجي: '#efe6d2',
  وردي: '#e7a0b5',
  أزرق: '#2f5fd0',
  كحلي: '#26335f',
  أبيض: '#ffffff',
  أخضر: '#3f8f5f',
  أحمر: '#c8362f',
}

export const swatchColor = (name: string) => SWATCHES[name] ?? '#c5cce0'
