import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { tanstackStartCookies } from 'better-auth/tanstack-start'

import { db } from '#/db'
import * as schema from '#/db/schema'

// Auth stub for FR-2.4: sessions/accounts persist to the same Postgres
// database as the ledger. `user.role` (viewer | editor | admin, see
// src/db/schema.ts) is the RBAC hook that later ledger/dashboard tickets
// authorize against — no permission checks are implemented here, this is
// infrastructure only.
export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema,
  }),
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: 'string',
        input: false,
        defaultValue: 'viewer',
      },
    },
  },
  plugins: [tanstackStartCookies()],
})
