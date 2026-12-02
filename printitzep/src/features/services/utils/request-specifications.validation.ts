import { customRequestFlowSchema } from '../schemas/custom-request-flow.schema'
import { REQUEST_SPECIFICATIONS_COPY as COPY } from '../constants/request-specifications'
import type {
  RequestSpecificationsErrors,
  RequestSpecificationsValues,
} from '../types/request-specifications.types'

/**
 * Stage 4 validation. It reuses the field rules of the shared flow schema
 * (`customRequestFlowSchema.shape`) instead of redefining them, so the
 * quantity range (1–100, integer) and the allowed usage conditions stay
 * defined in exactly one place.
 */
export function validateRequestSpecifications(
  values: RequestSpecificationsValues,
): RequestSpecificationsErrors {
  const { shape } = customRequestFlowSchema
  const errors: RequestSpecificationsErrors = {}

  if (!shape.quantity.safeParse(values.quantity).success) {
    errors.quantity = COPY.quantityError
  }
  if (!shape.usageConditions.safeParse(values.usageConditions).success) {
    errors.usageConditions = COPY.conditionsError
  }
  if (!shape.usageContext.safeParse(values.usageContext).success) {
    errors.usageContext = COPY.usageError
  }
  if (!shape.colorPreference.safeParse(values.colorPreference).success) {
    errors.colorPreference = COPY.colorError
  }

  return errors
}
