import { create } from 'zustand'
import type { RequestStepId } from '../constants/request-steps'
import type { CustomRequestType } from '../types/custom-request.types'
import type { RequestPhotosData } from '../types/request-draft.types'
import type { RequestSpecificationsValues } from '../types/request-specifications.types'
import {
  INITIAL_MEASUREMENTS_DRAFT,
  type RequestMeasurementsDraft,
} from '../utils/request-measurements.utils'

const emptyPhotos = (): RequestPhotosData => ({
  partName: '',
  manufacturerModel: '',
  frontImage: null,
  installationImage: null,
  additionalImages: [],
})

const emptySpecifications = (): RequestSpecificationsValues => ({
  usageContext: '',
  usageConditions: [],
  colorPreference: undefined,
  quantity: 1,
})

interface RequestDraftState {
  type: CustomRequestType | null
  step: RequestStepId
  photos: RequestPhotosData
  measurements: RequestMeasurementsDraft
  specifications: RequestSpecificationsValues
  /** Opens a draft; keeps the current one when the type did not change. */
  startRequest: (type: CustomRequestType) => void
  updatePhotos: (patch: Partial<RequestPhotosData>) => void
  updateMeasurements: (next: RequestMeasurementsDraft) => void
  updateSpecifications: (patch: Partial<RequestSpecificationsValues>) => void
  goToStep: (step: RequestStepId) => void
  resetDraft: () => void
}

/**
 * Shared draft of the custom request wizard. It lives in memory (no persist
 * middleware) because it holds `File` objects, which cannot be serialized.
 * Each stage owns one slice (`photos`, `measurements`, `specifications`).
 */
export const useRequestDraftStore = create<RequestDraftState>()((set) => ({
  type: null,
  step: 'photos',
  photos: emptyPhotos(),
  measurements: INITIAL_MEASUREMENTS_DRAFT,
  specifications: emptySpecifications(),

  startRequest: (type) =>
    set((state) =>
      state.type === type
        ? state
        : {
            type,
            step: 'photos',
            photos: emptyPhotos(),
            measurements: INITIAL_MEASUREMENTS_DRAFT,
            specifications: emptySpecifications(),
          },
    ),

  updatePhotos: (patch) =>
    set((state) => ({ photos: { ...state.photos, ...patch } })),

  updateMeasurements: (next) => set({ measurements: next }),

  updateSpecifications: (patch) =>
    set((state) => ({ specifications: { ...state.specifications, ...patch } })),

  goToStep: (step) => set({ step }),

  resetDraft: () =>
    set({
      type: null,
      step: 'photos',
      photos: emptyPhotos(),
      measurements: INITIAL_MEASUREMENTS_DRAFT,
      specifications: emptySpecifications(),
    }),
}))
