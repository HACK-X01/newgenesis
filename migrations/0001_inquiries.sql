-- Idempotent schema definition matching the existing remote `newgenesis-inquiries` D1 database.
-- Safe for initializing local Wrangler D1 state (`--local`) without affecting existing remote data.

CREATE TABLE IF NOT EXISTS inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reference_id TEXT NOT NULL UNIQUE,
  submitted_at TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  business_name TEXT,
  service_type TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new'
);

CREATE INDEX IF NOT EXISTS idx_inquiries_submitted_at ON inquiries(submitted_at);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
