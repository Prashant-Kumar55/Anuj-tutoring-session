// =============================================
// LOCAL STORAGE DATABASE — Reliable class-based implementation
// Mirrors Supabase query API. No Proxy, no PromiseLike interface.
// Uses plain `then()` method so `await` works correctly.
// =============================================

import { v4 as uuidv4 } from 'uuid';

const PREFIX = 'ats_';

function getRows<T>(table: string): T[] {
  try {
    const raw = localStorage.getItem(PREFIX + table);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function saveRows<T>(table: string, rows: T[]): void {
  localStorage.setItem(PREFIX + table, JSON.stringify(rows));
}

function nowISO(): string {
  return new Date().toISOString();
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

// =============================================
// AUTH
// =============================================
export interface LocalUser {
  id: string;
  email: string;
  password_hash: string;
  coaching_centre_name: string;
  created_at: string;
}

export interface LocalSession {
  user: { id: string; email: string };
}

function encodePass(s: string): string {
  return btoa(encodeURIComponent(s + '_ats_salt'));
}
function verifyPass(raw: string, hash: string): boolean {
  return encodePass(raw) === hash;
}

export function getLocalSession(): LocalSession | null {
  try {
    return JSON.parse(sessionStorage.getItem('ats_session') || 'null');
  } catch {
    return null;
  }
}
export function setLocalSession(s: LocalSession | null): void {
  if (s) sessionStorage.setItem('ats_session', JSON.stringify(s));
  else sessionStorage.removeItem('ats_session');
}

export const localAuth = {
  signUp(email: string, password: string, coachingCentreName: string): { error: Error | null } {
    const users = getRows<LocalUser>('auth_users');
    if (users.find((u) => u.email.toLowerCase() === email.toLowerCase()))
      return { error: new Error('An account with this email already exists.') };
    const newUser: LocalUser = {
      id: uuidv4(),
      email: email.toLowerCase().trim(),
      password_hash: encodePass(password),
      coaching_centre_name: coachingCentreName,
      created_at: nowISO(),
    };
    users.push(newUser);
    saveRows('auth_users', users);
    return { error: null };
  },

  signIn(email: string, password: string): { error: Error | null; session: LocalSession | null } {
    const user = getRows<LocalUser>('auth_users').find(
      (u) => u.email.toLowerCase() === email.toLowerCase().trim()
    );
    if (!user || !verifyPass(password, user.password_hash))
      return { error: new Error('Invalid email or password.'), session: null };
    const session: LocalSession = { user: { id: user.id, email: user.email } };
    setLocalSession(session);
    return { error: null, session };
  },

  signOut() { setLocalSession(null); },

  resetPassword(_email: string): { error: Error | null } { return { error: null }; },

  updatePassword(password: string): { error: Error | null } {
    const session = getLocalSession();
    if (!session) return { error: new Error('Not authenticated') };
    const users = getRows<LocalUser>('auth_users');
    const idx = users.findIndex((u) => u.id === session.user.id);
    if (idx === -1) return { error: new Error('User not found') };
    users[idx].password_hash = encodePass(password);
    saveRows('auth_users', users);
    return { error: null };
  },
};

// =============================================
// SELECT BUILDER
// =============================================
class SelectBuilder<T extends Row> {
  private _filters: Array<(r: T) => boolean> = [];
  private _orders: Array<{ field: string; asc: boolean }> = [];
  private _limitN: number | null = null;
  private _isSingle = false;
  private _table: string;

  constructor(table: string) { this._table = table; }

  select(_columns = '*'): this { return this; }

  eq(field: string, value: unknown): this {
    this._filters.push((r) => r[field] === value);
    return this;
  }

  neq(field: string, value: unknown): this {
    this._filters.push((r) => r[field] !== value);
    return this;
  }

  ilike(field: string, pattern: string): this {
    const clean = pattern.replace(/%/g, '').toLowerCase();
    this._filters.push((r) => String(r[field] ?? '').toLowerCase().includes(clean));
    return this;
  }

  order(field: string, opts?: { ascending?: boolean }): this {
    this._orders.push({ field, asc: opts?.ascending !== false });
    return this;
  }

  limit(n: number): this { this._limitN = n; return this; }

  single(): this { this._isSingle = true; return this; }

  private _run(): { data: T | T[] | null; error: null } {
    let result = getRows<T>(this._table).filter((r) => this._filters.every((f) => f(r)));
    if (this._orders.length > 0) {
      result.sort((a, b) => {
        for (const { field: f, asc } of this._orders) {
          const av = String(a[f] ?? '');
          const bv = String(b[f] ?? '');
          if (av < bv) return asc ? -1 : 1;
          if (av > bv) return asc ? 1 : -1;
        }
        return 0;
      });
    }
    if (this._limitN !== null) result = result.slice(0, this._limitN);
    return { data: this._isSingle ? (result[0] ?? null) : result, error: null };
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  then(resolve: (v: any) => any, reject?: (e: any) => any): Promise<any> {
    return Promise.resolve(this._run()).then(resolve, reject);
  }
}

// =============================================
// INSERT BUILDER
// =============================================
class InsertBuilder<T extends Row> {
  private _records: Partial<T>[];
  private _table: string;
  private _isSingle = false;

  constructor(table: string, records: Partial<T>[]) {
    this._table = table;
    this._records = records;
  }

  select(_cols = '*'): this { return this; }
  single(): this { this._isSingle = true; return this; }

  private _run(): { data: T | T[] | null; error: null } {
    const rows = getRows<T>(this._table);
    const inserted: T[] = this._records.map(
      (rec) => ({ id: uuidv4(), created_at: nowISO(), updated_at: nowISO(), ...rec } as unknown as T)
    );
    rows.push(...inserted);
    saveRows(this._table, rows);
    return { data: this._isSingle ? (inserted[0] ?? null) : inserted, error: null };
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  then(resolve: (v: any) => any, reject?: (e: any) => any): Promise<any> {
    return Promise.resolve(this._run()).then(resolve, reject);
  }
}

// =============================================
// UPDATE BUILDER
// =============================================
class UpdateBuilder<T extends Row> {
  private _updates: Partial<T>;
  private _table: string;
  private _filters: Array<(r: T) => boolean> = [];

  constructor(table: string, updates: Partial<T>) {
    this._table = table;
    this._updates = updates;
  }

  eq(field: string, value: unknown): this {
    this._filters.push((r) => r[field] === value);
    return this;
  }

  private _run(): { data: null; error: null } {
    const rows = getRows<T>(this._table);
    const updated = rows.map((r) =>
      this._filters.every((f) => f(r))
        ? ({ ...r, ...this._updates, updated_at: nowISO() } as unknown as T)
        : r
    );
    saveRows(this._table, updated);
    return { data: null, error: null };
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  then(resolve: (v: any) => any, reject?: (e: any) => any): Promise<any> {
    return Promise.resolve(this._run()).then(resolve, reject);
  }
}

// =============================================
// DELETE BUILDER
// =============================================
class DeleteBuilder<T extends Row> {
  private _table: string;
  private _filters: Array<(r: T) => boolean> = [];

  constructor(table: string) { this._table = table; }

  eq(field: string, value: unknown): this {
    this._filters.push((r) => r[field] === value);
    return this;
  }

  private _run(): { data: null; error: null } {
    const rows = getRows<T>(this._table);
    saveRows(this._table, rows.filter((r) => !this._filters.every((f) => f(r))));
    return { data: null, error: null };
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  then(resolve: (v: any) => any, reject?: (e: any) => any): Promise<any> {
    return Promise.resolve(this._run()).then(resolve, reject);
  }
}

// =============================================
// UPSERT BUILDER
// =============================================
class UpsertBuilder<T extends Row> {
  private _record: Partial<T>;
  private _table: string;
  private _conflictFields: string[];

  constructor(table: string, record: Partial<T>, conflictFields: string[]) {
    this._table = table;
    this._record = record;
    this._conflictFields = conflictFields;
  }

  private _run(): { data: null; error: null } {
    const rows = getRows<T>(this._table);
    const matchIdx = rows.findIndex((r) =>
      this._conflictFields.every((f) => r[f] !== undefined && r[f] === (this._record as Row)[f])
    );
    if (matchIdx >= 0) {
      rows[matchIdx] = { ...rows[matchIdx], ...this._record, updated_at: nowISO() } as T;
    } else {
      rows.push({ id: uuidv4(), created_at: nowISO(), updated_at: nowISO(), ...this._record } as unknown as T);
    }
    saveRows(this._table, rows);
    return { data: null, error: null };
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  then(resolve: (v: any) => any, reject?: (e: any) => any): Promise<any> {
    return Promise.resolve(this._run()).then(resolve, reject);
  }
}

// =============================================
// STORAGE (Demo)
// =============================================
const demoStorage = {
  from(_bucket: string) {
    return {
      upload(path: string, _file: File): Promise<{ data: { path: string } | null; error: Error | null }> {
        return Promise.resolve({ data: { path }, error: null });
      },
      getPublicUrl(path: string): { data: { publicUrl: string } } {
        return { data: { publicUrl: `demo://${path}` } };
      },
      remove(_paths: string[]): Promise<{ data: null; error: null }> {
        return Promise.resolve({ data: null, error: null });
      },
    };
  },
};

// =============================================
// MAIN LOCAL DB EXPORT
// =============================================
export const localDB = {
  from<T extends Row>(table: string) {
    return {
      select(columns = '*') { return new SelectBuilder<T>(table).select(columns); },
      insert(record: Partial<T> | Partial<T>[]) {
        return new InsertBuilder<T>(table, Array.isArray(record) ? record : [record]);
      },
      update(updates: Partial<T>) { return new UpdateBuilder<T>(table, updates); },
      upsert(record: Partial<T>, opts?: { onConflict?: string }) {
        const fields = opts?.onConflict?.split(',').map((s) => s.trim()) ?? ['id'];
        return new UpsertBuilder<T>(table, record, fields);
      },
      delete() { return new DeleteBuilder<T>(table); },
    };
  },
  storage: demoStorage,
};
