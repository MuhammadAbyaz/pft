import {
  boolean,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core'

/**
 * Standard audit columns required by NFR-4 (immutable audit trail). Spread
 * this into every domain table so every row records who created/changed it
 * and when.
 */
export const auditColumns = {
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
  createdBy: text('created_by'),
  updatedBy: text('updated_by'),
}

// RBAC roles for FR-2.4. Ledger/dashboard authorization logic is out of
// scope for this ticket; this enum only prepares the auth layer for it.
export const roleEnum = pgEnum('role', ['viewer', 'editor', 'admin'])

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('email_verified').notNull().default(false),
  image: text('image'),
  role: roleEnum('role').notNull().default('viewer'),
  ...auditColumns,
})

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  userId: text('user_id')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  token: text('token').notNull().unique(),
  expiresAt: timestamp('expires_at').notNull(),
  ipAddress: text('ip_address'),
  userAgent: text('user_agent'),
  ...auditColumns,
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  userId: text('user_id')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accountId: text('account_id').notNull(),
  providerId: text('provider_id').notNull(),
  accessToken: text('access_token'),
  refreshToken: text('refresh_token'),
  password: text('password'),
  ...auditColumns,
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  ...auditColumns,
})

/**
 * Demo table kept from the base scaffold to prove the audit-column
 * convention end-to-end (see src/routes/demo/drizzle.tsx). Not part of the
 * ledger domain, which is out of scope for this ticket.
 */
export const todos = pgTable('todos', {
  id: serial().primaryKey(),
  title: text().notNull(),
  ...auditColumns,
})
