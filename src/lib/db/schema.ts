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

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Resume = typeof resumes.$inferSelect;
export type NewResume = typeof resumes.$inferInsert;

