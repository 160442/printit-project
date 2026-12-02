import { useFilePreviewUrl } from '../../hooks/use-file-preview-url'

interface RequestPhotoPreviewProps {
  file: File
  /** 1-based position, used in the image alt text and the remove action. */
  number: number
  onRemove: () => void
}

/** One uploaded image: 112 × 96 preview with its own "remove" action. */
export function RequestPhotoPreview({ file, number, onRemove }: RequestPhotoPreviewProps) {
  const url = useFilePreviewUrl(file)

  return (
    <li className="flex w-28 flex-col items-stretch gap-5">
      <img
        src={url ?? undefined}
        alt={`صورة القطعة ${number}`}
        className="h-24 w-28 bg-background object-cover"
      />
      <button
        type="button"
        onClick={onRemove}
        className="cursor-pointer text-center text-sm/5 underline outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {`إزالة الصورة ${number}`}
      </button>
    </li>
  )
}
