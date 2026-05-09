/* app.js — Main application logic */
'use strict';

/* ── STATE ── */
let currentUser = null;
let currentPage = 'dashboard';
let allTransactions = [];
let txnPage = 1;
const PAGE_SIZE = 10;
let editingTxnId = null;
let productList = [];

/* ── HELPERS ── */
const $ = id => document.getElementById(id);
const fmt = n => '₹' + Number(n || 0).toLocaleString('en-IN');
const fmtDate = d => new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

function toast(msg, type = 'success') {
  const el = $('toast');
  el.textContent = msg;
  el.className = `toast ${type}`;
  setTimeout(() => el.classList.add('hidden'), 3000);
}

function showAlert(id, msg, type = 'error') {
  const el = $(id);
  el.textContent = msg;
  el.className = type === 'success' ? 'hidden' : 'alert-error';
  if (type !== 'success') el.classList.remove('hidden');
}

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

function updateGreeting() {
  const el = $('greeting');
  if (!el) return;
  const firstName = currentUser?.name?.trim().split(' ')[0] || 'there';
  el.textContent = `${greeting()}, ${firstName}! 👋`;
}

const categoryEmoji = {
  Salary:'💼', Freelance:'💻', Investment:'📈', Gift:'🎁', 'Other Income':'💰',
  Food:'🍔', Travel:'✈️', Bills:'🧾', Shopping:'🛍️', Entertainment:'🎬',
  Healthcare:'🏥', Education:'📚', Rent:'🏠', Utilities:'💡', 'Other Expense':'💸'
};

/* ── AUTH ── */
$('show-register').addEventListener('click', e => { e.preventDefault(); $('login-card').classList.add('hidden'); $('register-card').classList.remove('hidden'); });
$('show-login').addEventListener('click', e => { e.preventDefault(); $('register-card').classList.add('hidden'); $('login-card').classList.remove('hidden'); });

function showAuth() {
  $('auth-screen').classList.remove('hidden');
  $('app').classList.add('hidden');
}

function showApp() {
  $('auth-screen').classList.add('hidden');
  $('app').classList.remove('hidden');
  $('user-avatar').textContent = (currentUser?.name?.[0] || 'U').toUpperCase();
  updateGreeting();
  navigateTo('dashboard');
  loadProductList();
}

$('show-register').addEventListener('click', e => { e.preventDefault(); $('login-card').classList.add('hidden'); $('register-card').classList.remove('hidden'); });
$('show-login').addEventListener('click', e => { e.preventDefault(); $('register-card').classList.add('hidden'); $('login-card').classList.remove('hidden'); });

$('login-btn').addEventListener('click', async () => {
  const email = $('login-email').value.trim(), password = $('login-password').value;
  if (!email || !password) return showAlert('login-error', 'Please fill all fields');
  try {
    $('login-btn').textContent = 'Signing in…';
    const data = await Api.login({ email, password });
    Api.token = data.token;
    localStorage.setItem('ft_token', data.token);
    currentUser = data.user;
    $('login-error').classList.add('hidden');
    showApp();
  } catch (e) {
    showAlert('login-error', e.message);
  } finally { $('login-btn').textContent = 'Sign In'; }
});

$('register-btn').addEventListener('click', async () => {
  const name = $('reg-name').value.trim(), email = $('reg-email').value.trim(),
        password = $('reg-password').value, monthlyBudget = $('reg-budget').value;
  if (!name || !email || !password) return showAlert('reg-error', 'Please fill all required fields');
  try {
    $('register-btn').textContent = 'Creating…';
    const data = await Api.register({ name, email, password, ...(monthlyBudget ? { monthlyBudget: +monthlyBudget } : {}) });
    Api.token = data.token;
    localStorage.setItem('ft_token', data.token);
    currentUser = data.user;
    $('reg-error').classList.add('hidden');
    showApp();
  } catch (e) {
    showAlert('reg-error', e.message);
  } finally { $('register-btn').textContent = 'Create Account'; }
});

$('logout-btn').addEventListener('click', () => {
  Api.token = null;
  localStorage.removeItem('ft_token');
  currentUser = null;
  showAuth();
});

/* ── NAVIGATION ── */
function navigateTo(page) {
  currentPage = page;
  document.querySelectorAll('.page').forEach(p => { p.classList.remove('active'); p.classList.add('hidden'); });
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const pageEl = $(`page-${page}`);
  document.querySelectorAll(`.nav-item[data-page="${page}"]`).forEach(n => n.classList.add('active'));
  if (pageEl) { pageEl.classList.remove('hidden'); pageEl.classList.add('active'); }
  const titles = { dashboard:'Dashboard', transactions:'Transactions', analytics:'Analytics', budget:'Budget', advisor:'Purchase Advisor' };
  $('page-title').textContent = titles[page] || page;
  if (page === 'dashboard') loadDashboard();
  if (page === 'transactions') loadTransactions();
  if (page === 'analytics') loadAnalytics();
  if (page === 'budget') loadBudget();
  // Close mobile sidebar
  document.querySelector('.sidebar').classList.remove('open');
}

document.querySelectorAll('.nav-item').forEach(n => {
  n.addEventListener('click', e => { e.preventDefault(); navigateTo(n.dataset.page); });
});
document.querySelectorAll('[data-page]').forEach(el => {
  if (!el.classList.contains('nav-item')) el.addEventListener('click', e => { e.preventDefault(); navigateTo(el.dataset.page); });
});

$('menu-toggle').addEventListener('click', () => $('sidebar').classList.toggle('open'));

/* ── THEME ── */
$('theme-toggle').addEventListener('click', () => {
  const isDark = document.documentElement.dataset.theme === 'dark';
  document.documentElement.dataset.theme = isDark ? 'light' : 'dark';
  $('theme-toggle').textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('ft_theme', isDark ? 'light' : 'dark');
});

/* ── DASHBOARD ── */
async function loadDashboard() {
  try {
    const { summary } = await Api.getSummary();
    $('total-balance').textContent = fmt(summary.balance);
    $('total-income').textContent = fmt(summary.totalIncome);
    $('total-expense').textContent = fmt(summary.totalExpense);
    const budget = currentUser?.monthlyBudget || 0;
    const remaining = budget - (summary.monthlyExpense || 0);
    $('budget-remaining').textContent = fmt(remaining);
    Charts.buildFromSummary(summary);
    await loadRecentTransactions();
  } catch (e) { console.error(e); }
}

async function loadRecentTransactions() {
  try {
    const { transactions } = await Api.getTransactions({ limit: 5 });
    renderTransactionList('recent-txns', transactions);
  } catch (e) { console.error(e); }
}

/* ── TRANSACTIONS ── */
async function loadTransactions(page = 1) {
  txnPage = page;
  const params = { limit: PAGE_SIZE, page };
  const type = $('filter-type').value, cat = $('filter-category').value,
        start = $('filter-start').value, end = $('filter-end').value;
  if (type) params.type = type;
  if (cat) params.category = cat;
  if (start) params.startDate = start;
  if (end) params.endDate = end;
  try {
    const { transactions, total } = await Api.getTransactions(params);
    allTransactions = transactions;
    renderTransactionList('transactions-list', transactions, true);
    renderPagination(total, page);
  } catch (e) { console.error(e); }
}

$('apply-filters').addEventListener('click', () => loadTransactions(1));
$('clear-filters').addEventListener('click', () => {
  ['filter-type','filter-category','filter-start','filter-end'].forEach(id => $(id).value = '');
  loadTransactions(1);
});

const paymentMethodIcons = { cash: '💵', upi: '📱', card: '💳', bank: '🏦' };

function renderTransactionList(containerId, list, withActions = false) {
  const container = $(containerId);
  if (!list?.length) { container.innerHTML = '<div class="empty-state">No transactions found.</div>'; return; }
  container.innerHTML = list.map(t => `
    <div class="txn-row" data-id="${t._id}">
      <div class="txn-icon ${t.type}">${categoryEmoji[t.category] || (t.type==='income'?'📥':'📤')}</div>
      <div class="txn-info">
        <div class="txn-desc">${t.description || t.category}</div>
        <div class="txn-meta">${t.category} • ${fmtDate(t.date)} ${t.paymentMethod ? `• ${paymentMethodIcons[t.paymentMethod] || ''} ${t.paymentMethod}` : ''}</div>
      </div>
      <span class="txn-amount ${t.type}">${t.type==='income'?'+':'-'}${fmt(t.amount)}</span>
      ${withActions ? `<div class="txn-actions">
        <button class="txn-btn" onclick="openEditModal('${t._id}')" title="Edit">✏️</button>
        <button class="txn-btn" onclick="deleteTransaction('${t._id}')" title="Delete">🗑️</button>
      </div>` : ''}
    </div>`).join('');
}

function renderPagination(total, current) {
  const pages = Math.ceil(total / PAGE_SIZE);
  const el = $('pagination');
  if (pages <= 1) { el.innerHTML = ''; return; }
  el.innerHTML = Array.from({ length: pages }, (_, i) =>
    `<button class="page-btn ${i+1===current?'active':''}" onclick="loadTransactions(${i+1})">${i+1}</button>`
  ).join('');
}

function refreshAfterTransactionChange({ resetPage = false } = {}) {
  const pageToLoad = resetPage ? 1 : txnPage;
  if (currentPage === 'transactions') loadTransactions(pageToLoad);
  if (currentPage === 'dashboard') loadDashboard();
}

/* ── ADD / EDIT TRANSACTION ── */
$('add-txn-btn').addEventListener('click', () => openModal());

function openModal(txn = null) {
  editingTxnId = txn?._id || null;
  $('modal-title').textContent = txn ? 'Edit Transaction' : 'Add Transaction';
  $('txn-amount').value = txn?.amount || '';
  $('txn-type').value = txn?.type || 'expense';
  $('txn-category').value = txn?.category || 'Food';
  $('txn-date').value = txn?.date ? txn.date.slice(0,10) : new Date().toISOString().slice(0,10);
  $('txn-desc').value = txn?.description || '';
  $('txn-payment-method').value = txn?.paymentMethod || 'upi';
  $('txn-error').classList.add('hidden');
  $('txn-modal').classList.remove('hidden');
}

function openEditModal(id) {
  const txn = allTransactions.find(t => t._id === id);
  if (txn) openModal(txn);
}

[$('close-modal'), $('cancel-modal')].forEach(el => el.addEventListener('click', () => $('txn-modal').classList.add('hidden')));

$('save-txn-btn').addEventListener('click', async () => {
  const amount = parseFloat($('txn-amount').value);
  const type = $('txn-type').value, category = $('txn-category').value;
  const date = $('txn-date').value, description = $('txn-desc').value.trim();
  const paymentMethod = $('txn-payment-method').value;
  if (!amount || amount <= 0) return showAlert('txn-error', 'Please enter a valid amount');
  try {
    $('save-txn-btn').textContent = 'Saving…';
    const payload = { amount, type, category, date, description, paymentMethod };
    if (editingTxnId) await Api.updateTransaction(editingTxnId, payload);
    else await Api.createTransaction(payload);
    $('txn-modal').classList.add('hidden');
    toast(editingTxnId ? 'Transaction updated!' : 'Transaction added!');
    refreshAfterTransactionChange();
  } catch (e) {
    showAlert('txn-error', e.message);
  } finally { $('save-txn-btn').textContent = 'Save Transaction'; }
});

window.deleteTransaction = async (id) => {
  if (!confirm('Delete this transaction?')) return;
  try {
    await Api.deleteTransaction(id);
    toast('Transaction deleted', 'error');
    refreshAfterTransactionChange();
  } catch (e) { toast(e.message, 'error'); }
};

const deleteAllBtn = $('delete-all-btn');
if (deleteAllBtn) {
  deleteAllBtn.addEventListener('click', async () => {
    if (!confirm('Delete ALL transactions? This cannot be undone.')) return;
    try {
      await Api.deleteAllTransactions();
      toast('All transactions deleted', 'error');
      refreshAfterTransactionChange({ resetPage: true });
    } catch (e) { toast(e.message, 'error'); }
  });
}

/* ── ANALYTICS ── */
async function loadAnalytics() {
  try {
    const { summary } = await Api.getSummary();
    Charts.buildFromSummary(summary);
  } catch (e) { console.error(e); }
}

/* ── BUDGET ── */
async function loadBudget() {
  try {
    const budget = currentUser?.monthlyBudget || 0;
    $('budget-input').value = budget;
    $('b-budget').textContent = fmt(budget);
    const { summary } = await Api.getSummary();
    const spent = summary.monthlyExpense || 0;
    const remaining = budget - spent;
    $('b-spent').textContent = fmt(spent);
    $('b-remaining').textContent = fmt(remaining);
    const pct = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
    const bar = $('budget-progress');
    bar.style.width = pct + '%';
    bar.className = 'progress-bar' + (pct >= 100 ? ' danger' : pct >= 80 ? ' warning' : '');
    $('budget-progress-label').textContent = `${pct.toFixed(0)}% used`;
    const warn = $('budget-warning');
    if (budget > 0 && spent > budget) {
      warn.textContent = `⚠️ You've exceeded your budget by ${fmt(spent - budget)}!`;
      warn.className = 'alert alert-error';
    } else if (budget > 0 && pct >= 80) {
      warn.textContent = `⚡ You've used ${pct.toFixed(0)}% of your monthly budget. Be careful!`;
      warn.className = 'alert alert-warning';
    } else { warn.className = 'alert hidden'; }

    // Predictive Budgeting
    const pExp = summary.predictiveBudget?.predictedMonthlyExpense || 0;
    const isOver = summary.predictiveBudget?.isOverTrack;
    $('b-predicted').textContent = fmt(pExp);
    const pAlert = $('b-prediction-alert');
    if (budget > 0) {
      if (isOver) {
        pAlert.textContent = `⚠️ Based on your daily spending, you are predicted to exceed your budget by ${fmt(pExp - budget)}!`;
        pAlert.className = 'alert alert-error';
      } else {
        pAlert.textContent = `✅ Great job! You are on track to stay under budget.`;
        pAlert.className = 'alert';
        pAlert.style.backgroundColor = 'rgba(0,200,83,0.1)';
        pAlert.style.color = 'var(--green)';
      }
      pAlert.classList.remove('hidden');
    } else { pAlert.classList.add('hidden'); }

    // Savings Challenge (No-Spend Days)
    const noSpend = summary.savingsChallenge?.noSpendDays || 0;
    const passed = summary.savingsChallenge?.totalDaysPassed || 1;
    $('b-nospend').textContent = `${noSpend} / ${passed} Days`;
    $('nospend-progress').style.width = Math.min((noSpend / passed) * 100, 100) + '%';

  } catch (e) { console.error(e); }
}

$('save-budget-btn').addEventListener('click', async () => {
  const val = parseFloat($('budget-input').value);
  if (!val || val < 0) return showAlert('budget-msg', 'Please enter a valid budget amount');
  try {
    const { user } = await Api.updateBudget(val);
    currentUser = { ...currentUser, ...user };
    showAlert('budget-msg', '✅ Budget saved!', 'success');
    loadBudget();
    if (currentPage === 'dashboard') loadDashboard();
    setTimeout(() => $('budget-msg').classList.add('hidden'), 3000);
  } catch (e) { showAlert('budget-msg', e.message); }
});

/* ── PURCHASE ADVISOR ── */
async function loadProductList() {
  try {
    const { products } = await Api.listProducts();
    productList = products;
  } catch (e) {}
}

const searchInput = $('product-search');
const acList = $('autocomplete');

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  if (q.length < 2) { acList.classList.add('hidden'); return; }
  const matches = productList.filter(p => p.name.includes(q)).slice(0, 8);
  if (!matches.length) { acList.classList.add('hidden'); return; }
  acList.innerHTML = matches.map(p =>
    `<div class="autocomplete-item" onclick="selectProduct('${p.name}')">
      ${p.name} <span>${p.category}</span>
    </div>`).join('');
  acList.classList.remove('hidden');
});

window.selectProduct = (name) => {
  searchInput.value = name;
  acList.classList.add('hidden');
  searchProduct();
};

document.addEventListener('click', e => { if (!e.target.closest('.advisor-search-card')) acList.classList.add('hidden'); });

$('search-btn').addEventListener('click', searchProduct);
searchInput.addEventListener('keydown', e => { if (e.key === 'Enter') searchProduct(); });

async function searchProduct() {
  const q = searchInput.value.trim();
  if (!q) return;
  acList.classList.add('hidden');
  $('advisor-result').classList.add('hidden');
  $('advisor-error').classList.add('hidden');
  $('search-btn').textContent = '🔍 Searching…';
  try {
    const { product } = await Api.searchProduct(q);
    renderAdvisorResult(product);
  } catch (e) {
    renderAdvisorError(e.message, q);
  } finally { $('search-btn').textContent = '🔍 Search'; }
}

function renderAdvisorResult(product) {
  const { name, bestDeal, prices } = product;
  $('best-deal-banner').innerHTML =
    `🏆 Best Price for <strong>${name}</strong>: <span style="color:var(--green)">${bestDeal.platform}</span> at <strong>${fmt(bestDeal.price)}</strong>`;

  const platformIcons = {
    'Amazon': '📦', 'Flipkart': '🛒', 'Croma': '🏪', 'Myntra': '👕', 'Tata Cliq': '🛍️',
    'Blinkit ⚡': '⚡', 'Zepto ⚡': '⚡', 'Dunzo ⚡': '⚡'
  };
  
  $('price-cards').innerHTML = prices.map(p => `
    <div class="price-card ${p.platform === bestDeal.platform ? 'best' : ''}">
      <div class="price-card-header">
        <span class="platform-name">${platformIcons[p.platform] || '🛒'} ${p.platform}</span>
        ${p.platform === bestDeal.platform ? '<span class="best-badge">Best Deal</span>' : ''}
      </div>
      <div class="platform-price ${p.platform === bestDeal.platform ? 'best'   : ''}">${fmt(p.price)}</div>
      <a href="${p.url}" target="_blank" rel="noopener">
        <button class="btn-visit">Shop on ${p.platform.replace(' ⚡', '')} →</button>
      </a>
    </div>`).join('');

  // Affordability
  const budget = currentUser?.monthlyBudget || 0;
  const afford = $('affordability-msg');
  if (budget > 0 && bestDeal.price > 0) {
    const pct = ((bestDeal.price / budget) * 100).toFixed(0);
    afford.className = 'affordability-card';
    afford.innerHTML = pct > 100
      ? `💸 This product (<strong>${fmt(bestDeal.price)}</strong>) costs more than your entire monthly budget (${fmt(budget)}). Consider saving up!`
      : pct > 50
      ? `⚡ This product costs <strong>${pct}%</strong> of your monthly budget. Think carefully before buying!`
      : `✅ This product costs <strong>${pct}%</strong> of your monthly budget. Looks affordable!`;
  } else { afford.className = 'affordability-card hidden'; }

  $('advisor-result').classList.remove('hidden');
}

function renderAdvisorError(msg, q) {
  $('advisor-error-text').textContent = `😕 ${msg}`;
  const suggest = $('advisor-suggestions');
  if (productList.length) {
    const words = q.toLowerCase().split(' ');
    const hits = productList.filter(p => words.some(w => w.length > 2 && p.name.includes(w))).slice(0, 6);
    if (hits.length) {
      suggest.innerHTML = '<p style="color:var(--text2);margin-bottom:.5rem;font-size:.85rem">Did you mean:</p>' +
        hits.map(p => `<span class="suggestion-chip" onclick="selectProduct('${p.name}')">${p.name}</span>`).join('');
      suggest.classList.remove('hidden');
    }
  }
  $('advisor-error').classList.remove('hidden');
}

/* ── UPI SMS PARSING ── */
let parsedTransaction = null;

$('parse-sms-btn').addEventListener('click', async () => {
  const sms = $('sms-input').value.trim();
  if (!sms) return;
  try {
    $('parse-sms-btn').textContent = 'Analyzing...';
    const { parsed } = await Api.parseSMS(sms);
    parsedTransaction = parsed;
    $('parsed-amount').textContent = fmt(parsed.amount);
    $('parsed-type').textContent = parsed.type === 'income' ? '📥 Income' : '📤 Expense';
    $('parsed-category').textContent = parsed.category;
    $('parsed-desc').textContent = parsed.description || '-';
    $('parser-result').classList.remove('hidden');
    $('parser-error').classList.add('hidden');
  } catch (e) {
    $('parser-error').textContent = e.message;
    $('parser-error').classList.remove('hidden');
    $('parser-result').classList.add('hidden');
    parsedTransaction = null;
  } finally { $('parse-sms-btn').textContent = 'Analyze Transaction'; }
});

$('use-parsed-btn').addEventListener('click', () => {
  if (!parsedTransaction) return;
  openModal({
    amount: parsedTransaction.amount,
    type: parsedTransaction.type,
    category: parsedTransaction.category,
    date: parsedTransaction.date,
    description: parsedTransaction.description,
    paymentMethod: parsedTransaction.paymentMethod || 'upi'
  });
  $('sms-input').value = '';
  $('parser-result').classList.add('hidden');
  parsedTransaction = null;
});

/* ── CSV IMPORT ── */
let parsedCSVTransactions = [];

$('csv-import-btn').addEventListener('click', () => {
  $('csv-modal').classList.remove('hidden');
  $('csv-text').value = '';
  $('csv-preview').classList.add('hidden');
  $('csv-error').classList.add('hidden');
  $('import-csv-btn').classList.add('hidden');
  parsedCSVTransactions = [];
});

[$('close-csv-modal'), $('cancel-csv')].forEach(el => el.addEventListener('click', () => $('csv-modal').classList.add('hidden')));

$('preview-csv-btn').addEventListener('click', async () => {
  const csvText = $('csv-text').value.trim();
  if (!csvText) return showAlert('csv-error', 'Please paste CSV data');
  try {
    $('preview-csv-btn').textContent = 'Parsing...';
    const { transactions, errors } = await Api.parseCSV(csvText);
    parsedCSVTransactions = transactions;
    $('csv-count').textContent = transactions.length;
    $('csv-preview').innerHTML = transactions.slice(0, 3).map(t => 
      `<div class="csv-preview-item">${fmt(t.amount)} - ${t.type} - ${t.category} - ${t.date}</div>`
    ).join('') + (transactions.length > 3 ? `<div class="csv-preview-more">...and ${transactions.length - 3} more</div>` : '');
    if (errors.length) showAlert('csv-error', `Warning: ${errors.join(', ')}`);
    else $('csv-error').classList.add('hidden');
    $('csv-preview').classList.remove('hidden');
    if (transactions.length > 0) $('import-csv-btn').classList.remove('hidden');
  } catch (e) {
    showAlert('csv-error', e.message);
  } finally { $('preview-csv-btn').textContent = 'Preview'; }
});

$('import-csv-btn').addEventListener('click', async () => {
  if (!parsedCSVTransactions.length) return;
  try {
    $('import-csv-btn').textContent = 'Importing...';
    const { count } = await Api.importTransactions(parsedCSVTransactions);
    $('csv-modal').classList.add('hidden');
    toast(`Successfully imported ${count} transactions!`);
    loadTransactions(1);
  } catch (e) {
    showAlert('csv-error', e.message);
  } finally { $('import-csv-btn').textContent = 'Import All'; }
});

/* ── EXPORT CSV ── */
$('export-btn').addEventListener('click', async () => {
  try {
    const { transactions } = await Api.getTransactions({ limit: 1000 });
    if (!transactions.length) return toast('No transactions to export', 'error');
    const rows = [['Date','Type','Category','Amount','Description','PaymentMethod'],
      ...transactions.map(t => [fmtDate(t.date), t.type, t.category, t.amount, `"${t.description || ''}"`, t.paymentMethod || 'cash'])];
    const csv = rows.map(r => r.join(',')).join('\n');
    const a = document.createElement('a');
    a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
    a.download = `transactions_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    toast('CSV exported!');
  } catch (e) { toast(e.message, 'error'); }
});

/* ── BOOT ── */
async function boot() {
  const savedTheme = localStorage.getItem('ft_theme');
  if (savedTheme) { document.documentElement.dataset.theme = savedTheme; $('theme-toggle').textContent = savedTheme === 'light' ? '☀️' : '🌙'; }
  const token = localStorage.getItem('ft_token');
  if (token) {
    Api.token = token;
    try {
      const { user } = await Api.getMe();
      currentUser = user;
      showApp();
    } catch { showAuth(); }
  } else { showAuth(); }
}

boot();
