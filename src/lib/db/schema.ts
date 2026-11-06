import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  name: text('name'),
  avatarUrl: text('avatar_url'),
  plan: text('plan').notNull().default('free'), // 'free' | 'plus' | 'full'
  stripeCustomerId: text('stripe_customer_id'),
  stripeSubscriptionId: text('stripe_subscription_id'),
  subscriptionStatus: text('subscription_status').default('none'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

export const resumes = sqliteTable('resumes', {
  id: text('id').primaryKey(), // crypto.randomUUID()
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  title: text('title').notNull().default('Untitled Resume'),
  language: text('language').notNull().default('en'), // 'ar' | 'en' | 'fr'
  templateId: text('template_id').notNull().default('modern'),
  contentJson: text('content_json').notNull(), // Serialized ResumeContent JSON
  customizationJson: text('customization_json').notNull(), // Serialized style & sectionOrder JSON
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

export const planPurchases = sqliteTable('plan_purchases', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  plan: text('plan').notNull(),
  providerOrderId: text('provider_order_id').notNull(),
  providerCaptureId: text('provider_capture_id').notNull(),
  amountCents: integer('amount_cents').notNull(),
  currency: text('currency').notNull().default('USD'),
  capturedAt: integer('captured_at', { mode: 'timestamp' }).notNull(),
  baselineResumeIdsJson: text('baseline_resume_ids_json').notNull().default('[]'),
  status: text('status').notNull().default('active'),
  refundAmountCents: integer('refund_amount_cents'),
  refundReason: text('refund_reason'),
  refundRequestedAt: integer('refund_requested_at', { mode: 'timestamp' }),
  refundedAt: integer('refunded_at', { mode: 'timestamp' }),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

export const resumeDownloads = sqliteTable('resume_downloads', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  resumeId: text('resume_id').notNull().references(() => resumes.id, { onDelete: 'cascade' }),
  downloadedAt: integer('downloaded_at', { mode: 'timestamp' }).notNull(),
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Resume = typeof resumes.$inferSelect;
export type NewResume = typeof resumes.$inferInsert;
export type PlanPurchase = typeof planPurchases.$inferSelect;
export type ResumeDownload = typeof resumeDownloads.$inferSelect;

