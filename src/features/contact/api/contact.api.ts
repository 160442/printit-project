import { apiClient } from '@/shared/lib/axios'
import { getApiErrorStatus } from '@/shared/lib/apiError'

export interface ContactMessage {
  name: string
  email: string
  message: string
}

/** Endpoint of the contact form (POST, session + CSRF like every other write). */
const CONTACT_ENDPOINT = '/contact-messages'
const STORAGE_KEY = 'printit-contact-messages'

/** Keeps the message in this browser, so it is not lost while the endpoint is missing. */
function saveLocally(message: ContactMessage): void {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as unknown[]
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...saved, { ...message, createdAt: new Date().toISOString() }]))
}

/**
 * Sends the message to the API.
 *
 * The API documentation does not list a contact endpoint yet. Until it does, a 404/405 answer
 * falls back to saving the message locally (the old behaviour), so the form keeps working;
 * any other failure (network, 429, 5xx) is reported to the visitor.
 */
export async function sendContactMessage(message: ContactMessage): Promise<{ delivered: boolean }> {
  try {
    await apiClient.post(CONTACT_ENDPOINT, message)
    return { delivered: true }
  } catch (error) {
    const status = getApiErrorStatus(error)
    if (status === 404 || status === 405) {
      saveLocally(message)
      return { delivered: false }
    }
    throw error
  }
}
