// Talks to the GRAVE web app's Cloudflare Worker, which holds the database.
import AsyncStorage from '@react-native-async-storage/async-storage';

export const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://grave-web.ordo-parish-7k2m.workers.dev';
const TOKEN_KEY = 'grave-token';

async function call(path, body) {
  try {
    const token = await AsyncStorage.getItem(TOKEN_KEY);
    const res = await fetch(`${BASE_URL}/api/${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(body || {}),
    });
    const json = await res.json();
    if (!res.ok) return { data: null, error: { message: json.error || 'Request failed' } };
    return { ...json, error: null };
  } catch {
    return { data: null, error: { message: 'Could not reach the server. Check your internet connection.' } };
  }
}

class Query {
  constructor(table) {
    this.q = { table, action: 'select', filters: [] };
  }
  select(columns = '*') { this.q.columns = columns; return this; }
  insert(values) { return this.change('insert', values); }
  update(values) { return this.change('update', values); }
  delete() { return this.change('delete'); }
  change(action, values) {
    this.q.action = action;
    this.q.values = values;
    return this;
  }
  eq(column, value) { this.q.filters.push(['eq', column, value]); return this; }
  or(text) { this.q.or = text; return this; }
  single() { this.one = 'single'; return this; }
  maybeSingle() { this.one = 'maybe'; return this; }

  async run() {
    const res = await call('db', this.q);
    if (res.error || !this.one) return res;
    const rows = res.data || [];
    if (rows.length > 1 || (this.one === 'single' && rows.length === 0)) {
      return { data: null, error: { message: 'Expected one record' } };
    }
    return { ...res, data: rows[0] || null };
  }
  then(resolve, reject) { return this.run().then(resolve, reject); }
}

export const api = {
  from: (table) => new Query(table),
  auth: {
    async getSession() {
      if (!(await AsyncStorage.getItem(TOKEN_KEY))) return { data: { session: null } };
      const res = await call('auth/me');
      return { data: { session: res.user ? { user: res.user } : null } };
    },
    async signUp({ email, password, fullName }) {
      // visitor: an app account, which can never become an administrator by itself.
      const { error } = await call('auth/signup', { email, password, full_name: fullName, visitor: true });
      return { error };
    },
    async signInWithPassword(credentials) {
      const res = await call('auth/login', credentials);
      if (res.token) await AsyncStorage.setItem(TOKEN_KEY, res.token);
      return { data: { user: res.user || null }, error: res.error };
    },
    async signOut() {
      const { error } = await call('auth/logout');
      await AsyncStorage.removeItem(TOKEN_KEY);
      return { error };
    },
    async updateUser({ password }) {
      const { error } = await call('auth/password', { password });
      return { error };
    },
  },
};
