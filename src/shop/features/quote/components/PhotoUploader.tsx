import { useEffect, useRef, useState } from 'react'
import { ImagePlus, Loader2, Trash2, UploadCloud } from 'lucide-react'
import { Button } from '@/shop/shared/components/ui/button'
import { useToast } from '@/shop/shared/components/ui/toast'
import { cn } from '@/shop/shared/lib/utils'
import { photoFiles } from '../lib/photoFiles'

export function PhotoUploader({
  photos,
  onChange,
}: {
  photos: string[]
  onChange: (photos: string[]) => void
}) {
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const timer = useRef<number | null>(null)
  const { toast } = useToast()

  useEffect(() => () => {
    if (timer.current) window.clearInterval(timer.current)
  }, [])

  const upload = (file: File) => {
    // Backend limits: 1–5 photos, JPEG/PNG/WebP, 10 MiB each.
    if (photos.length >= 5) {
      toast({ title: 'وصلت للحد الأقصى', description: 'خمس صور كحد أقصى', variant: 'error' })
      return
    }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      toast({ title: 'نوع الملف غير مدعوم', description: 'ارفع صورة بصيغة JPG أو PNG أو WEBP', variant: 'error' })
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      toast({ title: 'الملف كبير جداً', description: 'الحد الأقصى 10 ميجابايت', variant: 'error' })
      return
    }
    if (photos.includes(file.name)) {
      toast({ title: 'الصورة مضافة مسبقاً', variant: 'info' })
      return
    }

    photoFiles.set(file.name, file)
    setUploading(file.name)
    setProgress(0)
    let current = 0
    timer.current = window.setInterval(() => {
      current += 20
      setProgress(current)
      if (current >= 100) {
        if (timer.current) window.clearInterval(timer.current)
        timer.current = null
        onChange([...photos, file.name])
        setUploading(null)
        toast({ title: 'تم رفع الصورة بنجاح', description: file.name })
      }
    }, 180)
  }

  const handleFiles = (files: FileList | null) => {
    if (!files?.length) return
    upload(files[0])
  }

  return (
    <div className="space-y-4">
      <label
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          handleFiles(event.dataTransfer.files)
        }}
        className={cn(
          'flex cursor-pointer flex-col items-center justify-center border-2 border-dashed px-6 py-12 text-center transition',
          dragging ? 'border-[#ffcc09] bg-muted' : 'border-border bg-muted hover:border-[#c5cce0]',
        )}
      >
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(event) => {
            handleFiles(event.target.files)
            event.target.value = ''
          }}
        />
        <span className="mb-3 flex size-12 items-center justify-center bg-[#ffcc09] text-[#3b1d55]">
          <UploadCloud className="size-6" />
        </span>
        <span className="text-sm font-bold text-foreground">اسحب الصورة هنا أو اضغط للاختيار</span>
        <span className="mt-1 text-caption text-muted-foreground">JPG أو PNG أو WEBP · حتى 10 ميجابايت · 5 صور كحد أقصى</span>
      </label>

      {uploading && (
        <div className="border border-border bg-card p-3">
          <div className="mb-2 flex items-center gap-2 text-caption text-muted-foreground">
            <Loader2 className="size-4 animate-spin text-foreground" />
            جاري رفع {uploading}…
          </div>
          <div className="h-1.5 overflow-hidden bg-[#ecebf6]">
            <div className="h-full bg-[#ffcc09] transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      {photos.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <div key={photo} className="flex items-center gap-3 border border-border bg-card p-3">
              <span className="flex size-10 shrink-0 items-center justify-center bg-[#ffcc09] text-[#3b1d55]">
                <ImagePlus className="size-5" />
              </span>
              <span className="min-w-0 flex-1 truncate text-caption font-medium text-foreground">{photo}</span>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`حذف ${photo}`}
                onClick={() => onChange(photos.filter((item) => item !== photo))}
                className="text-muted-foreground hover:text-red-600"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <div className="bg-muted p-4 text-caption leading-relaxed text-muted-foreground">
        <p className="mb-1 font-bold text-foreground">نصائح للحصول على عرض دقيق:</p>
        <p>صوّر القطعة من الأمام والخلف، وضع عملة أو قلم بجانبها كمرجع للقياس، وتجنّب الإضاءة القوية.</p>
      </div>
    </div>
  )
}
