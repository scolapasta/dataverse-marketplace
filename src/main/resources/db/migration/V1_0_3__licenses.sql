CREATE TABLE IF NOT EXISTS license (
    mkt_item_id bigint NOT NULL PRIMARY KEY,
    manifest_name varchar NOT NULL,
    uri varchar NOT NULL,
    short_description varchar NOT NULL,
    icon_url varchar,
    active boolean NOT NULL DEFAULT true,
    sort_order integer,
    rights_identifier varchar,
    rights_identifier_scheme varchar,
    scheme_uri varchar,
    language_code varchar,
    CONSTRAINT fk_license_mkt_item FOREIGN KEY (mkt_item_id) REFERENCES marketplace_item (id)
);

CREATE INDEX IF NOT EXISTS idx_license_active ON license(active);
CREATE INDEX IF NOT EXISTS idx_license_sort_order ON license(sort_order);
