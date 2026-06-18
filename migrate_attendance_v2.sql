-- Run this script manually in PostgreSQL to update the database schema for the attendance module

-- 1. Add new columns
ALTER TABLE attendances
  ADD COLUMN IF NOT EXISTS ot_minutes INTEGER,
  ADD COLUMN IF NOT EXISTS unit VARCHAR(50),
  ADD COLUMN IF NOT EXISTS unit_transfer_to VARCHAR(50),
  ADD COLUMN IF NOT EXISTS note TEXT;

-- 2. Add new values to existing ENUM
-- Note: PostgreSQL requires ENUM values to be added outside of transaction blocks
ALTER TYPE enum_attendances_status ADD VALUE IF NOT EXISTS 'ot';
ALTER TYPE enum_attendances_status ADD VALUE IF NOT EXISTS 'unit_transfer';
