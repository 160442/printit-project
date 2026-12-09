import { useId, useRef, useState, type DragEvent } from 'react'
import { cn } from '@/shared/lib/utils'
import uploadIcon from '../assets/icon-upload-images.svg'
import { ORDER_IMAGES_COPY as COPY } from '../constants/order-images'
import { ORDER_IMAGE_RULES, validateOrderImage } from '../schemas/order-images.schema'
import { OrderImagePreview } from './order-image-preview'

interface OrderImageUploaderProps {
  files: File[]
  onChange: (files: File[]) => void
  /** Validation error owned by the parent (e.g. "add at least one image"). */
  error?: string | null
  /** Upper bound for `files` (default: the shared limit). Lower it when other images already count. */
  maxImages?: number
  /** Shorter dropzone for forms that sit inside a card (e.g. re-submitting a request). */
  compact?: boolean
}

const signature = (file: File) => `${file.name}:${file.size}:${file.lastModified}`

/** Drag & drop / picker dropzone (white, 298px, 15px radius) with previews below it. */
export function OrderImageUploader({
  files,
  onChange,
  error,
  maxImages: maxImagesProp,
  compact = false,
}: OrderImageUploaderProps) {
  const errorId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [rejection, setRejection] = useState<string | null>(null)
  const visibleError = rejection ?? error

  function addFiles(selected: File[]) {
    const { maxFileSizeMb } = ORDER_IMAGE_RULES
    const maxImages = maxImagesProp ?? ORDER_IMAGE_RULES.maxImages
    const next = [...files]
    const known = new Set(next.map(signature))
    let message: string | null = null

    for (const file of selected) {
      const problem = validateOrderImage(file)
      if (problem === 'type') message ??= `«${file.name}» غير مدعوم، المسموح JPG أو PNG أو WebP فقط.`
      else if (problem === 'empty') message ??= `«${file.name}» فارغ.`
      else if (problem === 'size') message ??= `«${file.name}» أكبر من ${maxFileSizeMb} ميغابايت.`
      else if (known.has(signature(file))) message ??= `«${file.name}» مضافة مسبقًا.`
      else if (next.length >= maxImages) message ??= `يمكنك رفع ${maxImages} صور كحد أقصى.`
      else {
        next.push(file)
        known.add(signature(file))
      }
    }

    setRejection(message)
    if (next.length !== files.length) onChange(next)
  }

  function setDragState(event: DragEvent<HTMLElement>, value: boolean) {
    event.preventDefault()
    setDragging(value)
  }

  return (
    <div className="space-y-5">
      <input
        ref={inputRef}
        type="file"
        accept={ORDER_IMAGE_RULES.acceptAttribute}
        multiple
        className="hidden"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          const selected = Array.from(event.target.files ?? [])
          event.target.value = ''
          addFiles(selected)
        }}
      />

      <button
        type="button"
        aria-label={COPY.dropzoneLabel}
        aria-describedby={visibleError ? errorId : undefined}
        onClick={() => inputRef.current?.click()}
        onDragEnter={(event) => setDragState(event, true)}
        onDragOver={(event) => setDragState(event, true)}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false)
        }}
        onDrop={(event) => {
          setDragState(event, false)
          addFiles(Array.from(event.dataTransfer.files))
        }}
        className={cn(
          'flex w-full cursor-pointer flex-col items-center justify-center gap-4 rounded-[15px] bg-card p-[10px] text-center text-foreground outline-none transition-shadow',
          compact ? 'min-h-[180px] border border-dashed border-border' : 'min-h-[298px]',
          'focus-visible:ring-2 focus-visible:ring-ring',
          dragging && 'ring-2 ring-highlight',
          visibleError && 'ring-2 ring-destructive',
        )}
      >
        <img src={uploadIcon} width={compact ? 56 : 99} height={compact ? 56 : 99} alt="" aria-hidden="true" />
        <span className={cn('leading-[1.45] font-bold', compact ? 'text-base' : 'text-xl sm:text-[27px]')}>
          {COPY.dropzoneTitle}
        </span>
        <span className={cn('max-w-full leading-[1.45] font-medium', compact ? 'text-sm' : 'text-base sm:text-[19px]')}>
          {COPY.dropzoneHint}
        </span>
      </button>

      {visibleError && (
        <p id={errorId} role="alert" className="text-sm font-medium text-destructive">
          {visibleError}
        </p>
      )}

      {files.length > 0 && (
        <ul aria-label={COPY.imagesListLabel} className="flex flex-wrap gap-5">
          {files.map((file, index) => (
            <OrderImagePreview
              key={signature(file)}
              file={file}
              number={index + 1}
              onRemove={() => {
                setRejection(null)
                onChange(files.filter((_, i) => i !== index))
              }}
            />
          ))}
        </ul>
      )}
    </div>
  )
}
