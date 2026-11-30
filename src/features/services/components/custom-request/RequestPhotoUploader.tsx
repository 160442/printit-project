import { useRef, useState, type DragEvent } from 'react'
import { Check, ImagePlus, RefreshCw, UploadCloud, X } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { cn } from '@/shared/lib/utils'
import { useFilePreviewUrl } from '../../hooks/use-file-preview-url'
import { useServicesTranslation } from '../../hooks/use-services-translation'
import {
  REQUEST_PHOTO_RULES,
  validateRequestPhoto,
} from '../../schemas/request-photos.schema'
import { formatFileSize } from '../../utils/format-file-size'

interface RequestPhotoUploaderProps {
  id: string
  /** `single` holds one image (front / installation), `multiple` a list. */
  mode: 'single' | 'multiple'
  title: string
  hint?: string
  required?: boolean
  /** Upper bound of images in `multiple` mode. */
  maxFiles?: number
  /** Label of the picker button in `multiple` mode. */
  chooseLabel?: string
  /** Small line under the list in `multiple` mode (counter / limit reached). */
  statusLabel?: string
  files: File[]
  onChange: (files: File[]) => void
  /** Validation error owned by the parent form (e.g. "photo is required"). */
  error?: string
  className?: string
}

function PhotoThumb({ file, alt, className }: { file: File; alt: string; className?: string }) {
  const url = useFilePreviewUrl(file)
  return (
    <img
      src={url ?? undefined}
      alt={alt}
      className={cn('shrink-0 border bg-muted object-cover', className)}
    />
  )
}

const fileSignature = (file: File) => `${file.name}:${file.size}:${file.lastModified}`

/**
 * Reusable image picker of the request wizard. Supports click and drag & drop,
 * previews, remove / replace, and validates type and size in code. It is
 * controlled: the parent owns the `File` objects (the request draft).
 */
export function RequestPhotoUploader({
  id,
  mode,
  title,
  hint,
  required = false,
  maxFiles = 1,
  chooseLabel,
  statusLabel,
  files,
  onChange,
  error,
  className,
}: RequestPhotoUploaderProps) {
  const { t } = useServicesTranslation()
  const copy = t.uploader
  const isSingle = mode === 'single'
  const limit = isSingle ? 1 : maxFiles
  const isFull = files.length >= limit

  const addInputRef = useRef<HTMLInputElement>(null)
  const replaceInputRef = useRef<HTMLInputElement>(null)
  const replaceIndexRef = useRef(0)
  const [dragging, setDragging] = useState(false)
  const [rejection, setRejection] = useState<string | null>(null)

  const errorId = `${id}-error`
  const visibleError = rejection ?? error

  function applySelection(selected: File[], replaceIndex: number | null) {
    let message: string | null = null
    const accepted: File[] = []

    for (const file of selected) {
      const problem = validateRequestPhoto(file)
      if (problem === 'type') {
        message ??= copy.errors.invalidType(file.name)
      } else if (problem === 'size') {
        message ??= copy.errors.tooLarge(file.name, REQUEST_PHOTO_RULES.maxFileSizeMb)
      } else {
        accepted.push(file)
      }
    }

    let next: File[] | null = null

    if (isSingle) {
      if (accepted[0]) next = [accepted[0]]
    } else {
      const base = [...files]
      const known = new Set(base.map(fileSignature))

      if (replaceIndex !== null) {
        const [replacement] = accepted
        if (replacement) {
          const others = new Set(base.filter((_, i) => i !== replaceIndex).map(fileSignature))
          if (others.has(fileSignature(replacement))) {
            message ??= copy.errors.duplicate(replacement.name)
          } else {
            base[replaceIndex] = replacement
            next = base
          }
        }
      } else {
        for (const file of accepted) {
          if (known.has(fileSignature(file))) {
            message ??= copy.errors.duplicate(file.name)
          } else if (base.length >= limit) {
            message ??= copy.errors.tooMany(limit)
          } else {
            base.push(file)
            known.add(fileSignature(file))
          }
        }
        if (base.length !== files.length) next = base
      }
    }

    setRejection(message)
    if (next) onChange(next)
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setDragging(false)
    applySelection(Array.from(event.dataTransfer.files), null)
  }

  const dropProps = {
    onDragEnter: (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault()
      setDragging(true)
    },
    onDragOver: (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault()
      setDragging(true)
    },
    onDragLeave: (event: DragEvent<HTMLDivElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
        setDragging(false)
      }
    },
    onDrop: handleDrop,
  }

  function removeAt(index: number) {
    setRejection(null)
    onChange(files.filter((_, i) => i !== index))
  }

  function openReplace(index: number) {
    replaceIndexRef.current = index
    replaceInputRef.current?.click()
  }

  const errorMessage = visibleError ? (
    <p id={errorId} role="alert" className="text-xs font-medium text-destructive">
      {visibleError}
    </p>
  ) : null

  const hiddenInputs = (
    <>
      <input
        ref={addInputRef}
        type="file"
        accept={REQUEST_PHOTO_RULES.acceptAttribute}
        multiple={!isSingle}
        className="hidden"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          const selected = Array.from(event.target.files ?? [])
          event.target.value = ''
          applySelection(selected, null)
        }}
      />
      <input
        ref={replaceInputRef}
        type="file"
        accept={REQUEST_PHOTO_RULES.acceptAttribute}
        className="hidden"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          const selected = Array.from(event.target.files ?? [])
          event.target.value = ''
          applySelection(selected, isSingle ? null : replaceIndexRef.current)
        }}
      />
    </>
  )

  /* ------------------------------ single image ----------------------------- */
  if (isSingle) {
    const file = files[0]

    return (
      <div className={cn('space-y-2', className)}>
        {hiddenInputs}

        {file ? (
          <div className="flex flex-wrap items-center gap-3 rounded-xl bg-primary p-3 text-primary-foreground">
            <PhotoThumb file={file} alt={title} className="size-14 rounded-lg" />

            <div className="min-w-0 flex-1 space-y-0.5">
              <p className="flex items-center gap-1.5 text-sm font-bold">
                <Check className="size-4 shrink-0" aria-hidden="true" />
                {title}
              </p>
              <p className="truncate text-xs">
                {file.name} · {formatFileSize(file.size)}
              </p>
              <p role="status" className="text-xs font-semibold">
                {copy.ready}
              </p>
            </div>

            <div className="flex gap-1">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => replaceInputRef.current?.click()}
                aria-label={copy.replaceNamed(title)}
              >
                <RefreshCw aria-hidden="true" />
                {copy.replace}
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => removeAt(0)}
                aria-label={copy.removeNamed(title)}
              >
                <X aria-hidden="true" />
                {copy.remove}
              </Button>
            </div>
          </div>
        ) : (
          <div
            {...dropProps}
            className={cn(
              'rounded-xl border-2 border-dashed bg-muted/50 p-3 transition-colors',
              dragging ? 'border-highlight bg-muted' : 'border-primary/70',
              visibleError && 'border-destructive',
            )}
          >
            <button
              type="button"
              id={id}
              onClick={() => addInputRef.current?.click()}
              aria-describedby={visibleError ? errorId : undefined}
              className="flex w-full cursor-pointer items-center gap-3 rounded-lg text-start outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-foreground">
                <ImagePlus className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1 space-y-0.5">
                <span className="block text-sm font-bold">
                  {title}
                  <span className="ms-2 text-xs font-medium text-muted-foreground">
                    · {required ? copy.required : copy.optional}
                  </span>
                </span>
                {hint && (
                  <span className="block text-xs text-muted-foreground">{hint}</span>
                )}
                <span className="block text-xs font-semibold">{copy.choose}</span>
                <span className="block text-xs text-muted-foreground">{copy.dropHere}</span>
              </span>
            </button>
          </div>
        )}

        {errorMessage}
      </div>
    )
  }

  /* ----------------------------- multiple images ---------------------------- */
  return (
    <div className={cn('space-y-3', className)}>
      {hiddenInputs}

      <div
        {...dropProps}
        className={cn(
          'flex flex-col gap-4 rounded-xl border border-dashed bg-muted/50 p-5 transition-colors sm:flex-row sm:items-center sm:justify-between',
          dragging ? 'border-highlight bg-muted' : 'border-primary/70',
          visibleError && 'border-destructive',
        )}
      >
        <div className="space-y-1.5">
          <h3 id={`${id}-title`} className="flex items-center gap-2 text-lg font-extrabold">
            <UploadCloud className="size-5 shrink-0" aria-hidden="true" />
            {title}
          </h3>
          {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
        </div>

        <Button
          type="button"
          id={id}
          variant="outline"
          size="lg"
          disabled={isFull}
          onClick={() => addInputRef.current?.click()}
          aria-describedby={visibleError ? errorId : undefined}
        >
          {chooseLabel ?? copy.choose}
        </Button>
      </div>

      {statusLabel && (
        <p className="text-xs text-muted-foreground" role="status">
          {statusLabel}
        </p>
      )}

      {files.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {files.map((file, index) => (
            <li
              key={`${fileSignature(file)}:${index}`}
              className="relative overflow-hidden rounded-xl border bg-card"
            >
              <PhotoThumb file={file} alt={file.name} className="h-28 w-full" />
              <p className="truncate px-2.5 py-2 text-xs">
                {file.name} · {formatFileSize(file.size)}
              </p>

              <div className="absolute inset-x-2 top-2 flex justify-between">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="size-8 rounded-full"
                  onClick={() => removeAt(index)}
                  aria-label={copy.removeNamed(file.name)}
                  title={copy.remove}
                >
                  <X aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="size-8 rounded-full"
                  onClick={() => openReplace(index)}
                  aria-label={copy.replaceNamed(file.name)}
                  title={copy.replace}
                >
                  <RefreshCw aria-hidden="true" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {errorMessage}
    </div>
  )
}
