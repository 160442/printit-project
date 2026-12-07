# Notifications integration

The navbar notification bell uses the existing authenticated `apiClient`.

## Endpoints

- `GET /api/v1/notifications?page=1&limit=20`
- `GET /api/v1/notifications/unread-count`
- `PATCH /api/v1/notifications/:id/read`
- `PATCH /api/v1/notifications/read-all`

PATCH requests intentionally send no body. The shared Axios client attaches the
session cookie and fetches/attaches the session-bound `X-CSRF-Token` automatically.

The notification list and unread count poll every 45 seconds while a user is signed
in. Polling stops when the component is disabled/unmounted or the browser tab is in
the background. Signing out clears the React Query cache through the existing auth
provider subscription.

Mock notifications are used only when `VITE_USE_MOCK_API=true` (local demo). Production uses `VITE_USE_MOCK_API=false` and `VITE_API_URL=/api/v1`. Netlify and
Vercel route `/api/*` and `/media/*` through the existing Render backend proxy rules.

The backend must implement the agreed response contract and set its session cookie
for the proxied HTTPS origin. Until the four notification endpoints exist on the
backend, the notification panel will display the API error state rather than silently
showing fake production notifications.
