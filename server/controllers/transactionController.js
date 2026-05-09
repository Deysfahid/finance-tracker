const DB = require('../db');

// GET /api/transactions
const getTransactions = (req, res) => {
  try {
    const { category, type, startDate, endDate, limit = 50, page = 1 } = req.query;
    let txns = DB.find('transactions', { userId: req.user._id });

    if (type) txns = txns.filter(t => t.type === type);
    if (category) txns = txns.filter(t => t.category === category);
    if (startDate) txns = txns.filter(t => new Date(t.date) >= new Date(startDate));
    if (endDate) txns = txns.filter(t => new Date(t.date) <= new Date(endDate));

    // Sort newest first
    txns.sort((a, b) => new Date(b.date) - new Date(a.date));

    const total = txns.length;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const paginated = txns.slice(skip, skip + parseInt(limit));

    res.json({ success: true, count: paginated.length, total, transactions: paginated });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

// POST /api/transactions
const createTransaction = (req, res) => {
  try {
    let { amount, type, category, date, description, paymentMethod } = req.body;
    if (!amount || !type || !category) return res.status(400).json({ success: false, message: 'Amount, type and category are required' });

    // 1. Automated Categorization based on description keywords
    if (description && type === 'expense') {
      const d = description.toLowerCase();
      if (d.includes('starbucks') || d.includes('mcdonalds') || d.includes('swiggy') || d.includes('zomato')) category = 'Food';
      else if (d.includes('uber') || d.includes('ola') || d.includes('flight') || d.includes('train')) category = 'Travel';
      else if (d.includes('amazon') || d.includes('flipkart') || d.includes('myntra')) category = 'Shopping';
      else if (d.includes('netflix') || d.includes('spotify') || d.includes('cinema')) category = 'Entertainment';
      else if (d.includes('hospital') || d.includes('pharmacy') || d.includes('clinic')) category = 'Healthcare';
    }

    const txn = DB.insert('transactions', {
      userId: req.user._id,
      amount: parseFloat(amount),
      type, category,
      date: date ? new Date(date).toISOString() : new Date().toISOString(),
      description: description || '',
      paymentMethod: paymentMethod || 'cash'
    });
    res.status(201).json({ success: true, transaction: txn });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};

// PUT /api/transactions/:id
const updateTransaction = (req, res) => {
  try {
    const txn = DB.findById('transactions', req.params.id);
    if (!txn) return res.status(404).json({ success: false, message: 'Transaction not found' });
    if (txn.userId !== req.user._id) return res.status(403).json({ success: false, message: 'Not authorized' });

    const { amount, type, category, date, description, paymentMethod } = req.body;
    const updated = DB.updateById('transactions', req.params.id, {
      ...(amount !== undefined && { amount: parseFloat(amount) }),
      ...(type && { type }),
      ...(category && { category }),
      ...(date && { date: new Date(date).toISOString() }),
      ...(description !== undefined && { description }),
      ...(paymentMethod && { paymentMethod })
    });
    res.json({ success: true, transaction: updated });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};

// DELETE /api/transactions/:id
const deleteTransaction = (req, res) => {
  try {
    const txn = DB.findById('transactions', req.params.id);
    if (!txn) return res.status(404).json({ success: false, message: 'Transaction not found' });
    if (txn.userId !== req.user._id) return res.status(403).json({ success: false, message: 'Not authorized' });
    DB.deleteById('transactions', req.params.id);
    res.json({ success: true, message: 'Transaction deleted' });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

// DELETE /api/transactions/all
const deleteAllTransactions = (req, res) => {
  try {
    const deleted = DB.deleteMany('transactions', t => t.userId === req.user._id);
    res.json({ success: true, message: 'All transactions deleted', deleted });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

// GET /api/transactions/summary
const getSummary = (req, res) => {
  try {
    const allTxns = DB.find('transactions', { userId: req.user._id });

    const totalIncome = allTxns.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const totalExpense = allTxns.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

    // This month
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
    const thisMonth = allTxns.filter(t => {
      const d = new Date(t.date);
      return t.type === 'expense' && d >= startOfMonth && d <= endOfMonth;
    });
    const monthlyExpense = thisMonth.reduce((s, t) => s + t.amount, 0);

    // Category breakdown (this month's expenses)
    const catMap = {};
    thisMonth.forEach(t => { catMap[t.category] = (catMap[t.category] || 0) + t.amount; });
    const categoryBreakdown = Object.entries(catMap).map(([_id, total]) => ({ _id, total })).sort((a, b) => b.total - a.total);

    // Monthly trend (last 6 months)
    const monthlyTrend = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const y = d.getFullYear(), m = d.getMonth();
      const start = new Date(y, m, 1), end = new Date(y, m + 1, 0, 23, 59, 59);
      const inRange = allTxns.filter(t => { const td = new Date(t.date); return td >= start && td <= end; });
      const inc = inRange.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
      const exp = inRange.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      if (inc) monthlyTrend.push({ _id: { year: y, month: m + 1, type: 'income' }, total: inc });
      if (exp) monthlyTrend.push({ _id: { year: y, month: m + 1, type: 'expense' }, total: exp });
    }

    // 2. Predictive Budgeting (Simple Linear Regression / Average)
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const currentDay = now.getDate();
    const dailyAverage = monthlyExpense / currentDay;
    const predictedMonthlyExpense = dailyAverage * daysInMonth;
    const predictiveBudget = {
      predictedMonthlyExpense,
      isOverTrack: req.user.monthlyBudget > 0 && predictedMonthlyExpense > req.user.monthlyBudget
    };

    // 3. Savings Challenge (No-Spend Days tracker)
    // Find unique days this month where an expense occurred (up to the current day)
    const pastAndPresentExpenses = thisMonth.filter(t => new Date(t.date).getDate() <= currentDay);
    const daysWithExpenses = new Set(pastAndPresentExpenses.map(t => new Date(t.date).getDate()));
    const noSpendDays = Math.max(0, currentDay - daysWithExpenses.size);
    const savingsChallenge = {
      noSpendDays,
      totalDaysPassed: currentDay
    };

    res.json({ success: true, summary: { totalIncome, totalExpense, balance: totalIncome - totalExpense, monthlyExpense, categoryBreakdown, monthlyTrend, predictiveBudget, savingsChallenge } });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

module.exports = { getTransactions, createTransaction, updateTransaction, deleteTransaction, deleteAllTransactions, getSummary };
