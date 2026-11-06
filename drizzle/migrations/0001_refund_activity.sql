CREATE TABLE `plan_purchases` (
  `id` text PRIMARY KEY NOT NULL,
  `user_id` text NOT NULL,
  `plan` text NOT NULL,
  `provider_order_id` text NOT NULL,
  `provider_capture_id` text NOT NULL,
  `amount_cents` integer NOT NULL,
  `currency` text DEFAULT 'USD' NOT NULL,
  `captured_at` integer NOT NULL,
  `baseline_resume_ids_json` text DEFAULT '[]' NOT NULL,
  `status` text DEFAULT 'active' NOT NULL,
  `refund_amount_cents` integer,
  `refund_reason` text,
  `refund_requested_at` integer,
  `refunded_at` integer,
  `created_at` integer NOT NULL,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `resume_downloads` (
  `id` text PRIMARY KEY NOT NULL,
  `user_id` text NOT NULL,
  `resume_id` text NOT NULL,
  `downloaded_at` integer NOT NULL,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
  FOREIGN KEY (`resume_id`) REFERENCES `resumes`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `plan_purchases_user_id_idx` ON `plan_purchases` (`user_id`);
--> statement-breakpoint
CREATE UNIQUE INDEX `plan_purchases_provider_order_id_idx` ON `plan_purchases` (`provider_order_id`);
--> statement-breakpoint
CREATE INDEX `resume_downloads_user_id_idx` ON `resume_downloads` (`user_id`);
CREATE INDEX `resume_downloads_resume_id_idx` ON `resume_downloads` (`resume_id`);
