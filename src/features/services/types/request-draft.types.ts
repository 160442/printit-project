/** Data collected by the "Part Photos" stage (Figma screen 02). */
export interface RequestPhotosData {
  partName: string
  /** Manufacturer and model in a single optional field, as in the design. */
  manufacturerModel?: string
  frontImage: File | null
  installationImage: File | null
  additionalImages: File[]
}
