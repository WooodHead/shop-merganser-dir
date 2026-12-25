CREATE TABLE IF NOT EXISTS sm_presets (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL,
  label TEXT NOT NULL,
  gmv INTEGER NOT NULL,
  orders INTEGER NOT NULL,
  stores INTEGER NOT NULL,
  cycle TEXT NOT NULL CHECK (cycle IN ('annual', 'monthly')),
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sm_presets_owner_created ON sm_presets (owner_user_id, created_at DESC);
