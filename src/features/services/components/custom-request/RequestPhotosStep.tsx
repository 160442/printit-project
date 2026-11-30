import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft } from 'lucide-react'
import { FormField } from '@/shared/components/form/FormField'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { REQUEST_STEPS } from '../../constants/request-steps'
import { useServicesTranslation } from '../../hooks/use-services-translation'
import {
  REQUEST_PHOTO_RULES,
  createRequestPhotosSchema,
} from '../../schemas/request-photos.schema'
import { useRequestDraftStore } from '../../store/request-draft.store'
import type { RequestPhotosData } from '../../types/request-draft.types'
import { RequestPhotoUploader } from './RequestPhotoUploader'

/**
 * Stage 1 of the request wizard — "Part Photos" (Figma screen 02). Every
 * change is written to the shared request draft, so nothing is lost when the
 * user moves to another stage and comes back.
 */
export function RequestPhotosStep() {
  const { t } = useServicesTranslation()
  const copy = t.photos

  const photos = useRequestDraftStore((state) => state.photos)
  const updatePhotos = useRequestDraftStore((state) => state.updatePhotos)
  const goToStep = useRequestDraftStore((state) => state.goToStep)

  const schema = useMemo(() => createRequestPhotosSchema(t.validation), [t.validation])

  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm<RequestPhotosData>({
    resolver: zodResolver(schema),
    defaultValues: photos,
  })

  const fieldOptions = { shouldDirty: true, shouldValidate: isSubmitted }

  function commitFrontImage(file: File | null) {
    setValue('frontImage', file, fieldOptions)
    updatePhotos({ frontImage: file })
  }

  function commitInstallationImage(file: File | null) {
    setValue('installationImage', file, fieldOptions)
    updatePhotos({ installationImage: file })
  }

  function commitAdditionalImages(files: File[]) {
    setValue('additionalImages', files, fieldOptions)
    updatePhotos({ additionalImages: files })
  }

  const goNext = handleSubmit(
    () => goToStep('measurements'),
    () => {
      // Bring the first problem into view once the errors are rendered.
      requestAnimationFrame(() =>
        document
          .querySelector('[role="alert"]')
          ?.scrollIntoView({ block: 'center', behavior: 'smooth' }),
      )
    },
  )

  const additionalCount = photos.additionalImages.length
  const maxAdditional = REQUEST_PHOTO_RULES.maxAdditionalPhotos
  const additionalStatus =
    additionalCount >= maxAdditional
      ? copy.additional.limitReached
      : copy.additional.counter(additionalCount, maxAdditional)

  const stepNumber = REQUEST_STEPS.indexOf('photos') + 1

  return (
    <form onSubmit={goNext} noValidate className="space-y-6">
      <section aria-labelledby="request-part-info" className="space-y-4">
        <h2 id="request-part-info" className="text-2xl font-extrabold">
          {copy.partInfoTitle}
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label={copy.partName.label}
            htmlFor="request-part-name"
            error={errors.partName?.message}
          >
            <Input
              id="request-part-name"
              autoComplete="off"
              placeholder={copy.partName.placeholder}
              aria-invalid={errors.partName ? true : undefined}
              {...register('partName', {
                onChange: (event) => updatePhotos({ partName: event.target.value }),
              })}
            />
          </FormField>

          <FormField
            label={copy.manufacturerModel.label}
            htmlFor="request-manufacturer-model"
            error={errors.manufacturerModel?.message}
          >
            <Input
              id="request-manufacturer-model"
              autoComplete="off"
              placeholder={copy.manufacturerModel.placeholder}
              aria-invalid={errors.manufacturerModel ? true : undefined}
              {...register('manufacturerModel', {
                onChange: (event) =>
                  updatePhotos({ manufacturerModel: event.target.value }),
              })}
            />
          </FormField>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <RequestPhotoUploader
          id="request-front-photo"
          mode="single"
          required
          title={copy.front.title}
          hint={copy.front.hint}
          files={photos.frontImage ? [photos.frontImage] : []}
          onChange={(files) => commitFrontImage(files[0] ?? null)}
          error={errors.frontImage?.message}
        />

        <RequestPhotoUploader
          id="request-installation-photo"
          mode="single"
          required
          title={copy.installation.title}
          hint={copy.installation.hint}
          files={photos.installationImage ? [photos.installationImage] : []}
          onChange={(files) => commitInstallationImage(files[0] ?? null)}
          error={errors.installationImage?.message}
        />
      </div>

      <aside className="space-y-2 rounded-2xl bg-primary/15 p-5">
        <h3 className="font-extrabold">{copy.guidelines.title}</h3>
        <p className="text-sm text-muted-foreground">{copy.guidelines.body}</p>
      </aside>

      <RequestPhotoUploader
        id="request-additional-photos"
        mode="multiple"
        title={copy.additional.title}
        hint={copy.additional.hint}
        chooseLabel={copy.additional.choose}
        statusLabel={additionalStatus}
        maxFiles={maxAdditional}
        files={photos.additionalImages}
        onChange={(files) => commitAdditionalImages(files)}
        error={errors.additionalImages?.message ?? errors.additionalImages?.root?.message}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <Button type="submit" size="lg">
          {copy.next}
          <ArrowLeft className="rtl:rotate-0 ltr:rotate-180" aria-hidden="true" />
        </Button>
        <p className="text-sm text-muted-foreground">
          {t.wizard.stepProgress(stepNumber, REQUEST_STEPS.length)}
        </p>
      </div>
    </form>
  )
}
