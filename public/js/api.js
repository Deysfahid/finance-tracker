/* api.js — All fetch calls to the backend */
const BASE = '/api';

const Api = {
  token: localStorage.getItem('ft_token') || null,

  headers() {
    return { 'Content-Type': 'application/json', ...(this.token ? { Authorization: `Bearer ${this.token}` } : {}) };
  },

  async request(method, path, body) {
    const opts = { method, headers: this.headers() };
    if (body) opts.body = JSON.stringify(body);
    const res = await fetch(BASE + path, opts);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Request failed');
    return data;
  },

  // Auth
  register: (payload) => Api.request('POST', '/auth/register', payload),
  login: (payload) => Api.request('POST', '/auth/login', payload),
  getMe: () => Api.request('GET', '/auth/me'),
  updateBudget: (budget) => Api.request('PUT', '/auth/budget', { monthlyBudget: budget }),

  // Transactions
  getTransactions: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return Api.request('GET', `/transactions${q ? '?' + q : ''}`);
  },
  getSummary: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return Api.request('GET', `/transactions/summary${q ? '?' + q : ''}`);
  },
  createTransaction: (payload) => Api.request('POST', '/transactions', payload),
  updateTransaction: (id, payload) => Api.request('PUT', `/transactions/${id}`, payload),
  deleteTransaction: (id) => Api.request('DELETE', `/transactions/${id}`),
  deleteAllTransactions: () => Api.request('DELETE', '/transactions/all'),

  // Products
  searchProduct: (q) => Api.request('GET', `/products/search?q=${encodeURIComponent(q)}`),
  listProducts: () => Api.request('GET', '/products/list'),

  // UPI/SMS Parsing
  parseSMS: (sms) => Api.request('POST', '/upi/parse-sms', { sms }),
  parseCSV: (csvText) => Api.request('POST', '/upi/parse-csv', { csvText }),
  importTransactions: (transactions) => Api.request('POST', '/upi/import', { transactions }),
};
