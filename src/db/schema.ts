export const DATABASE_NAME = 'daily-ledger.db';

export const DATABASE_VERSION = 1;

export const MIGRATIONS: readonly { version: number; sql: string }[] = [
  {
    version: 1,
    sql: `
      CREATE TABLE businesses (
        id TEXT PRIMARY KEY NOT NULL,
        name TEXT NOT NULL,
        currency_code TEXT NOT NULL DEFAULT 'INR'
          CHECK (currency_code GLOB '[A-Z][A-Z][A-Z]'),
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE daily_ledgers (
        id TEXT PRIMARY KEY NOT NULL,
        business_id TEXT NOT NULL
          REFERENCES businesses(id) ON DELETE RESTRICT,
        ledger_date TEXT NOT NULL
          CHECK (
            length(ledger_date) = 10
            AND ledger_date GLOB
              '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
          ),
        title TEXT,
        notes TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        revision INTEGER NOT NULL DEFAULT 1 CHECK (revision > 0),
        sync_status TEXT NOT NULL DEFAULT 'local'
          CHECK (sync_status IN ('local', 'pending', 'synced')),
        deleted_at TEXT,
        UNIQUE (business_id, ledger_date)
      );

      CREATE INDEX idx_daily_ledgers_business_date
        ON daily_ledgers (business_id, ledger_date DESC);

      CREATE TABLE transactions (
        id TEXT PRIMARY KEY NOT NULL,
        ledger_id TEXT NOT NULL
          REFERENCES daily_ledgers(id) ON DELETE RESTRICT,
        name TEXT NOT NULL DEFAULT '',
        debit_minor_units INTEGER
          CHECK (debit_minor_units IS NULL OR debit_minor_units > 0),
        credit_minor_units INTEGER
          CHECK (credit_minor_units IS NULL OR credit_minor_units > 0),
        position INTEGER NOT NULL DEFAULT 0 CHECK (position >= 0),
        is_complete INTEGER NOT NULL DEFAULT 0 CHECK (is_complete IN (0, 1)),
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        revision INTEGER NOT NULL DEFAULT 1 CHECK (revision > 0),
        sync_status TEXT NOT NULL DEFAULT 'local'
          CHECK (sync_status IN ('local', 'pending', 'synced')),
        deleted_at TEXT,
        CHECK (debit_minor_units IS NULL OR credit_minor_units IS NULL),
        CHECK (
          is_complete = 0
          OR (
            length(trim(name)) > 0
            AND (
              (debit_minor_units IS NOT NULL AND credit_minor_units IS NULL)
              OR (debit_minor_units IS NULL AND credit_minor_units IS NOT NULL)
            )
          )
        )
      );

      CREATE INDEX idx_transactions_ledger_order
        ON transactions (ledger_id, deleted_at, position, created_at);
      CREATE INDEX idx_transactions_name
        ON transactions (name COLLATE NOCASE);

      CREATE TABLE sync_operations (
        operation_id TEXT PRIMARY KEY NOT NULL,
        entity_type TEXT NOT NULL
          CHECK (entity_type IN ('ledger', 'transaction')),
        entity_id TEXT NOT NULL,
        operation_type TEXT NOT NULL
          CHECK (operation_type IN ('create', 'update', 'delete')),
        local_revision INTEGER NOT NULL CHECK (local_revision > 0),
        queued_at TEXT NOT NULL,
        retry_count INTEGER NOT NULL DEFAULT 0 CHECK (retry_count >= 0),
        last_error TEXT,
        UNIQUE (entity_type, entity_id, operation_type, local_revision)
      );

      CREATE INDEX idx_sync_operations_queue
        ON sync_operations (queued_at);
    `,
  },
];
