import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Card, CardContent } from '@/shop/shared/components/ui/card'
import { PhotoUploader, photosSchema, useQuoteStore } from '@/features/quote'
import { StepActions } from '@/pages/StepActions'

export function RequestPhotosPage() {
  const navigate = useNavigate()
  const photos = useQuoteStore((state) => state.draft.photos)
  const setPhotos = useQuoteStore((state) => state.setPhotos)
  const [error, setError] = useState('')

  const next = () => {
    const result = photosSchema.safeParse({ photos })
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? 'أضف صورة واحدة على الأقل')
      return
    }
    setError('')
    navigate('/request/measurements')
  }

  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-h4 text-foreground">1. صور القطعة</h2>
        <p className="mt-1.5 text-caption text-muted-foreground">
          ارفع صورة واضحة للقطعة من الأمام والخلف. الصورة الجيدة توفّر علينا وعليك وقت.
        </p>

        <div className="mt-6">
          <PhotoUploader photos={photos} onChange={setPhotos} />
        </div>

        {error && <p className="mt-3 text-caption font-medium text-red-600" role="alert">{error}</p>}

        <StepActions backTo="/" onNext={next} nextLabel="التالي: القياسات" />
      </CardContent>
    </Card>
  )
}
