import { useId, useRef, useState, type DragEvent } from 'react'
import { Upload } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import { REQUEST_PHOTOS_COPY as COPY } from '../../constants/request-photos'
import {
  REQUEST_PHOTO_RULES,
  validateRequestPhoto,
} from '../../schemas/request-photos.schema'
import { RequestPhotoPreview } from './RequestPhotoPreview'

interface RequestPhotoUploaderProps {
  files: File[]
  onChange: (files: File[]) => void
  /** Validation error owned by the parent (e.g. "add at least one photo"). */
  error?: string | null
  className?: string
}

const fileSignature = (file: File) => `${file.name}:${file.size}:${file.lastModified}`

/**
 * Reusable image picker of the request wizard: a drag & drop / click dropzone
 * that always stays visible, plus the previews of the uploaded images below
 * it. Type, size, duplicate and count limits are enforced in code. Controlled:
 * the parent owns the `File` objects (the request draft).
 */
export function RequestPhotoUploader({
  files,
  onChange,
  error,
  className,
}: RequestPhotoUploaderProps) {
  const errorId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [rejection, setRejection] = useState<string | null>(null)
  const visibleError = rejection ?? error

  function addFiles(selected: File[]) {
    const { maxPhotos, maxFileSizeMb } = REQUEST_PHOTO_RULES
    const next = [...files]
    const known = new Set(next.map(fileSignature))
    let message: string | null = null

    for (const file of selected) {
      const problem = validateRequestPhoto(file)
      if (problem === 'type') {
        message ??= `«${file.name}» غير مدعوم، المسموح JPG أو PNG أو WebP فقط.`
      } else if (problem === 'empty') {
        message ??= `«${file.name}» فارغ.`
      } else if (problem === 'size') {
        message ??= `«${file.name}» أكبر من ${maxFileSizeMb} ميغابايت.`
      } else if (known.has(fileSignature(file))) {
        message ??= `«${file.name}» مضافة مسبقًا.`
      } else if (next.length >= maxPhotos) {
        message ??= `يمكنك رفع ${maxPhotos} صور كحد أقصى.`
      } else {
        next.push(file)
        known.add(fileSignature(file))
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
    <div className={cn('space-y-5', className)}>
      <input
        ref={inputRef}
        type="file"
        accept={REQUEST_PHOTO_RULES.acceptAttribute}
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
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setDragging(false)
          }
        }}
        onDrop={(event) => {
          setDragState(event, false)
          addFiles(Array.from(event.dataTransfer.files))
        }}
        className={cn(
          'flex h-44 min-h-44 w-full cursor-pointer flex-col items-center justify-center gap-4 border-[1.6px] border-dashed bg-background p-5 text-base/6 outline-none transition-colors',
          'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          dragging ? 'border-brand' : 'border-brand/30',
          visibleError && 'border-destructive',
        )}
      >
        <Upload className="size-5" aria-hidden="true" />
        <span>{COPY.dropzone}</span>
      </button>

      {visibleError && (
        <p id={errorId} role="alert" className="text-sm font-medium text-destructive">
          {visibleError}
        </p>
      )}

      {files.length > 0 && (
        <ul aria-label={COPY.imagesListLabel} className="flex flex-wrap gap-5">
          {files.map((file, index) => (
            <RequestPhotoPreview
              key={fileSignature(file)}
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
