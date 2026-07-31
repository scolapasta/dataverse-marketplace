ALTER TABLE license
    ADD COLUMN IF NOT EXISTS manifest_description varchar;

UPDATE license
SET manifest_description = short_description
WHERE manifest_description IS NULL;
