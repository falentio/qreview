import { createAuthClient } from "better-auth/react"
import { adminClient, organizationClient } from "better-auth/client/plugins"

import { ac, roles } from "./auth-permissions"

export const authClient = createAuthClient({
  basePath: "/api/auth",
  plugins: [organizationClient(), adminClient({ ac, roles })],
})
