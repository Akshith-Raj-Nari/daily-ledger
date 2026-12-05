export type SyncStatus = 'local' | 'pending' | 'synced';

export type BusinessRecord = {
  id: string;
  name: string;
  currency_code: string;
  created_at: string;
  updated_at: string;
};

export type DailyLedgerRecord = {
  id: string;
  business_id: string;
  ledger_date: string;
  title: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  revision: number;
  sync_status: SyncStatus;
  deleted_at: string | null;
};

export type TransactionRecord = {
  id: string;
  ledger_id: string;
  name: string;
  debit_minor_units: number | null;
  credit_minor_units: number | null;
  position: number;
  is_complete: 0 | 1;
  created_at: string;
  updated_at: string;
  revision: number;
  sync_status: SyncStatus;
  deleted_at: string | null;
};

export type SyncOperationRecord = {
  operation_id: string;
  entity_type: 'ledger' | 'transaction';
  entity_id: string;
  operation_type: 'create' | 'update' | 'delete';
  local_revision: number;
  queued_at: string;
  retry_count: number;
  last_error: string | null;
};
