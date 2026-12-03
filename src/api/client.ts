/**
 * The merged app has a single HTTP client: session cookie + CSRF token, base URL `VITE_API_URL`.
 * It is the one the auth feature already configures, so the services / checkout / orders
 * requests share the signed-in session and the 401 handling.
 */
export { apiClient } from '@/shared/lib/axios'
