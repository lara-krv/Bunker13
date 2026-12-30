-- Run once in the SQL Editor for the same database as DATABASE_URL.
CREATE TABLE IF NOT EXISTS bunker_visits (
  visitor text PRIMARY KEY,
  shelter jsonb NOT NULL,
  started timestamptz NOT NULL DEFAULT now(),
  expires timestamptz NOT NULL DEFAULT (now() + interval '24 hours'),
  window_start timestamptz NOT NULL DEFAULT now(),
  writes integer NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS visits_expiry ON bunker_visits(expires);
