
import type {
  CreateCustomRequestInput,
  ResubmitCustomRequestInput,
} from "../types/custom-request.types";

export function createCustomRequestFormData(
  data: CreateCustomRequestInput,
): FormData {
  const formData = new FormData();

  formData.append("type", data.type);
  formData.append("title", data.title);
  formData.append("description", data.description);
  formData.append("quantity", String(data.quantity));

  if (data.measurements) {
    formData.append(
      "measurementsJson",
      JSON.stringify(data.measurements),
    );
  }

  data.photos.forEach((photo) => {
    formData.append("photos", photo);
  });

  // sourceRequestId is not part of the multipart contract (additionalProperties: false).
  if (data.preferredMaterial) {
    formData.append("preferredMaterial", data.preferredMaterial);
  }

  if (data.preferredColor) {
    formData.append("preferredColor", data.preferredColor);
  }

  return formData;
}

export function resubmitCustomRequestFormData(
  data: ResubmitCustomRequestInput,
): FormData {
  const formData = new FormData();

  formData.append("status", data.status);

  if (data.title !== undefined) {
    formData.append("title", data.title);
  }

  if (data.description !== undefined) {
    formData.append("description", data.description);
  }

  if (data.quantity !== undefined) {
    formData.append("quantity", String(data.quantity));
  }

  if (data.measurements !== undefined) {
    formData.append(
      "measurementsJson",
      JSON.stringify(data.measurements),
    );
  }

  data.photos?.forEach((photo) => {
    formData.append("photos", photo);
  });

  data.removeAttachmentIds?.forEach((id) => {
    formData.append("removeAttachmentIds", id);
  });

  return formData;
}
