import { useMemo, useState, type FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getErrorText } from '@/api/errors'
import { apiClient } from '@/api/client'
import { env } from '@/shared/lib/env'
import { MAX_PHOTOS } from '@/shared/config/photo-limits'
import { quoteKeys } from '@/features/quote/api/queryKeys'
import type { CustomRequest } from '@/features/quote/api/quote.live'
import { resubmitCustomRequest } from '@/features/services/api/custom-request.api'
import { OrderImageUploader } from '@/features/services/components/order-image-uploader'
import { useFilePreviewUrl } from '@/features/services/hooks/use-file-preview-url'
import type { RequestAttachment } from '@/features/services/types/custom-request.types'
import { Button } from '@/shop/shared/components/ui/button'
import { useToast } from '@/shop/shared/components/ui/toast'
import { cn } from '@/shop/shared/lib/utils'

const MIN_DESCRIPTION = 15
const MAX_DESCRIPTION = 5000

/** `contentUrl` is a session-protected API path that already carries the `/api/v1` prefix. */
function resolveContentUrl(contentUrl: string): string {
  if (/^https?:\/\//i.test(contentUrl)) return contentUrl
  if (/^https?:\/\//i.test(env.apiUrl)) return new URL(contentUrl, env.apiUrl).href
  return contentUrl
}

/** A photo the customer already sent. Loaded through the API client so the session cookie is used. */
function ExistingPhoto({
  attachment,
  number,
  removed,
  restoreDisabled,
  onToggle,
}: {
  attachment: RequestAttachment
  number: number
  removed: boolean
  restoreDisabled: boolean
  onToggle: () => void
}) {
  const query = useQuery({
    queryKey: ['request-attachment', attachment.id],
    queryFn: async () =>
      (
        await apiClient.get<Blob>(resolveContentUrl(attachment.contentUrl), {
          baseURL: '',
          responseType: 'blob',
        })
      ).data,
    staleTime: Infinity,
    gcTime: 5 * 60_000,
    retry: false,
  })
  const file = useMemo(
    () => (query.data ? new File([query.data], attachment.fileName, { type: attachment.mimeType }) : null),
    [query.data, attachment.fileName, attachment.mimeType],
  )
  const url = useFilePreviewUrl(file)

  return (
    <li className="flex w-28 flex-col gap-3">
      <div className={cn('relative h-24 w-28 overflow-hidden rounded-sm bg-muted', removed && 'opacity-40')}>
        {url ? (
          <img src={url} alt={`الصورة المرسلة ${number}`} width={112} height={96} className="h-full w-full object-cover" />
        ) : (
          <span className="flex h-full items-center justify-center px-2 text-center text-xs text-muted-foreground">
            {query.isError ? 'تعذّر عرض الصورة' : '…'}
          </span>
        )}
      </div>
      <button
        type="button"
        onClick={onToggle}
        disabled={removed && restoreDisabled}
        className="cursor-pointer text-center text-sm text-foreground underline outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
      >
        {removed ? 'تراجع عن الإزالة' : `إزالة الصورة ${number}`}
      </button>
    </li>
  )
}

/**
 * NEEDS_INFO: the admin reviewed the request and asked for more. The customer re-uploads photos
 * and completes the description, then sends it back as SUBMITTED (PATCH multipart).
 * The 5-photo limit counts the photos already on the request plus the new ones.
 */
export function ResubmitRequestForm({ id, request }: { id: string; request: CustomRequest }) {
  const queryClient = useQueryClient()
  const { toast } = useToast()
  const attachments = request.attachments ?? []
  const [description, setDescription] = useState(request.description ?? '')
  const [files, setFiles] = useState<File[]>([])
  const [removedIds, setRemovedIds] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)

  const keptCount = attachments.length - removedIds.length
  const maxNew = Math.max(0, MAX_PHOTOS - keptCount)
  const totalCount = keptCount + files.length

  const resubmit = useMutation({
    mutationFn: () =>
      resubmitCustomRequest(id, {
        status: 'SUBMITTED',
        description: description.trim(),
        photos: files,
        removeAttachmentIds: removedIds,
      }),
    onSuccess: async () => {
      toast({ title: 'تم إرسال الطلب للمراجعة', description: 'رح نراجع التعديلات ونرجع لك.' })
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: quoteKeys.request(id) }),
        queryClient.invalidateQueries({ queryKey: quoteKeys.requests }),
        queryClient.invalidateQueries({ queryKey: ['custom-requests'] }),
      ])
    },
  })

  const toggleRemoved = (attachmentId: string) =>
    setRemovedIds((current) =>
      current.includes(attachmentId) ? current.filter((item) => item !== attachmentId) : [...current, attachmentId],
    )

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (description.trim().length < MIN_DESCRIPTION) {
      setError(`اكتب وصفاً من ${MIN_DESCRIPTION} حرفاً على الأقل.`)
      return
    }
    if (totalCount < 1) {
      setError('أضف صورة واحدة على الأقل للمتابعة.')
      return
    }
    setError(null)
    resubmit.mutate()
  }

  return (
    <form className="pi-card mb-5 max-w-xl space-y-6 p-6 text-sm" onSubmit={onSubmit} noValidate>
      <section className="space-y-3" aria-labelledby="resubmit-photos">
        <h2 id="resubmit-photos" className="text-base font-bold">الصور</h2>

        {attachments.length > 0 && (
          <ul aria-label="الصور المرسلة سابقاً" className="flex flex-wrap gap-5">
            {attachments.map((attachment, index) => (
              <ExistingPhoto
                key={attachment.id}
                attachment={attachment}
                number={index + 1}
                removed={removedIds.includes(attachment.id)}
                restoreDisabled={totalCount >= MAX_PHOTOS}
                onToggle={() => toggleRemoved(attachment.id)}
              />
            ))}
          </ul>
        )}

        {maxNew > 0 || files.length > 0 ? (
          <OrderImageUploader
            compact
            files={files}
            maxImages={maxNew}
            onChange={(next) => {
              setError(null)
              setFiles(next)
            }}
          />
        ) : (
          <p className="rounded-md bg-muted p-3 text-muted-foreground">
            وصلت للحد الأقصى ({MAX_PHOTOS} صور). أزل صورة قديمة إذا بدك تضيف صورة جديدة.
          </p>
        )}
      </section>

      <label className="block space-y-2">
        <span className="text-base font-bold">الوصف</span>
        <span className="block text-muted-foreground">
          أضف المعلومات اللي طلبها فريق المراجعة ({MIN_DESCRIPTION} حرفاً على الأقل).
        </span>
        <textarea
          required
          minLength={MIN_DESCRIPTION}
          maxLength={MAX_DESCRIPTION}
          rows={5}
          className="w-full rounded-md border border-border bg-card p-3"
          value={description}
          onChange={(event) => {
            setError(null)
            setDescription(event.target.value)
          }}
        />
      </label>

      {(error || resubmit.isError) && (
        <p className="text-destructive" role="alert">
          {error ?? getErrorText(resubmit.error)}
        </p>
      )}
      <Button type="submit" disabled={resubmit.isPending}>
        {resubmit.isPending ? 'جاري الإرسال…' : 'إعادة إرسال الطلب'}
      </Button>
    </form>
  )
}
