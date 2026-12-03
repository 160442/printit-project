/** Marks the first match of `query` inside `text` (used by the cart search). */
export function Highlight({ text, query }: { text: string; query: string }) {
  const needle = query.trim().toLowerCase()
  const index = needle ? text.toLowerCase().indexOf(needle) : -1
  if (index === -1) return <>{text}</>

  return (
    <>
      {text.slice(0, index)}
      <mark className="bg-[#ffcc09] px-0.5 text-inherit">{text.slice(index, index + needle.length)}</mark>
      {text.slice(index + needle.length)}
    </>
  )
}
