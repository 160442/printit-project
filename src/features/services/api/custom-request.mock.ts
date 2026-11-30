
import type {
  CustomRequest,
  CreateCustomRequestInput,
  ResubmitCustomRequestInput,
} from "../types/custom-request.types";

import type { PaginatedResponse } from "../types/pagination.types";

import {
  getMockCustomRequests,
  saveMockCustomRequests,
} from "../utils/custom-request.mock-storage";

const delay = (ms = 400) =>
  new Promise((resolve) => setTimeout(resolve, ms));

function createAttachment(file: File) {
  return {
    id: crypto.randomUUID(),
    fileName: file.name,
    mimeType: file.type as "image/jpeg" | "image/png" | "image/webp",
    sizeBytes: file.size,
    contentUrl: URL.createObjectURL(file),
  };
}

export async function mockCreateCustomRequest(
  data: CreateCustomRequestInput,
): Promise<CustomRequest> {
  await delay();

  const now = new Date().toISOString();

  const request: CustomRequest = {
    id: crypto.randomUUID(),
    customerId: "mock-customer",
    type: data.type,
    title: data.title,
    description: data.description,
    quantity: data.quantity,
    measurements: data.measurements ?? null,
    status: "SUBMITTED",
    reviewNote: null,
    rejectionReason: null,
    quoteId: null,
    attachments: data.photos.map(createAttachment),
    createdAt: now,
    updatedAt: now,
    sourceRequestId: data.sourceRequestId,
  };

  const requests = getMockCustomRequests();

  saveMockCustomRequests([request, ...requests]);

  return request;
}

export async function mockGetMyCustomRequests(): Promise<
  PaginatedResponse<CustomRequest>
> {
  await delay();

  const requests = getMockCustomRequests();

  return {
    data: requests,
    pagination: {
      page: 1,
      limit: requests.length,
      total: String(requests.length),
    },
  };
}

export async function mockGetCustomRequestById(
  id: string,
): Promise<CustomRequest> {
  await delay();

  const request = getMockCustomRequests().find(
    (item) => item.id === id,
  );

  if (!request) {
    throw new Error("Custom request not found");
  }

  return request;
}

export async function mockResubmitCustomRequest(
  id: string,
  data: ResubmitCustomRequestInput,
): Promise<CustomRequest> {
  await delay();

  const requests = getMockCustomRequests();
  const index = requests.findIndex((item) => item.id === id);

  if (index === -1) {
    throw new Error("Custom request not found");
  }

  const currentRequest = requests[index];

  const removedIds = new Set(data.removeAttachmentIds ?? []);

  const existingAttachments = currentRequest.attachments.filter(
    (attachment) => !removedIds.has(attachment.id),
  );

  const newAttachments = (data.photos ?? []).map(createAttachment);

  const updatedRequest: CustomRequest = {
    ...currentRequest,
    title: data.title ?? currentRequest.title,
    description: data.description ?? currentRequest.description,
    quantity: data.quantity ?? currentRequest.quantity,
    measurements: data.measurements ?? currentRequest.measurements,
    attachments: [...existingAttachments, ...newAttachments],
    status: "SUBMITTED",
    updatedAt: new Date().toISOString(),
  };

  requests[index] = updatedRequest;

  saveMockCustomRequests(requests);

  return updatedRequest;
}
