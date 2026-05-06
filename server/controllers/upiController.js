// SMS parsing logic — no external APIs, pure regex

const MERCHANT_CATEGORY_MAP = {
  amazon: 'Shopping', flipkart: 'Shopping', myntra: 'Shopping', meesho: 'Shopping', ajio: 'Shopping',
  swiggy: 'Food', zomato: 'Food', dominos: 'Food', mcdonald: 'Food', kfc: 'Food', pizza: 'Food',
  uber: 'Travel', ola: 'Travel', rapido: 'Travel', irctc: 'Travel', makemytrip: 'Travel', goibibo: 'Travel',
  netflix: 'Entertainment', spotify: 'Entertainment', hotstar: 'Entertainment', amazon_prime: 'Entertainment', youtube: 'Entertainment',
  electricity: 'Bills', airtel: 'Bills', jio: 'Bills', vodafone: 'Bills', bsnl: 'Bills', bescom: 'Bills', tata: 'Bills',
  apollo: 'Healthcare', medplus: 'Healthcare', pharmeasy: 'Healthcare', netmeds: 'Healthcare',
  byju: 'Education', unacademy: 'Education', coursera: 'Education', udemy: 'Education',
  salary: 'Salary', payroll: 'Salary',
  rent: 'Rent', housing: 'Rent',
  hdfc: 'Bills', sbi: 'Bills', icici: 'Bills', axis: 'Bills',
  recharge: 'Bills', dth: 'Bills', fastag: 'Travel',
  phonepe: 'Shopping', paytm: 'Shopping', gpay: 'Shopping', google_pay: 'Shopping',
  cred: 'Entertainment', cRED: 'Entertainment',
  apple: 'Shopping', mi: 'Shopping', oneplus: 'Shopping', samsung: 'Shopping',
  blinkit: 'Food', zepto: 'Food', dunzo: 'Food',
  upi: 'UPI', bank: 'Bills',
  gift: 'Gift', voucher: 'Gift',
};

// @desc    Parse a UPI SMS string into transaction fields
// @route   POST /api/upi/parse-sms
// @access  Private
const parseSMS = (req, res) => {
  try {
    const { sms } = req.body;
    if (!sms || sms.trim().length < 5) {
      return res.status(400).json({ success: false, message: 'Please provide an SMS text to parse' });
    }

    const text = sms.trim();
    const result = extractFromSMS(text);

    if (!result.amount) {
      return res.status(422).json({
        success: false,
        message: 'Could not find an amount in the SMS. Make sure it contains ₹, Rs., or a number.',
        parsed: result
      });
    }

    res.json({ success: true, parsed: result });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

function extractFromSMS(text) {
  // 1. Extract amount: ₹500, Rs.500, Rs 500, INR 500, debited Rs 500
  let amount = null;
  const amountPatterns = [
    /(?:₹|Rs\.?|INR)\s*([0-9,]+(?:\.[0-9]{1,2})?)/i,
    /([0-9,]+(?:\.[0-9]{1,2})?)\s*(?:₹|Rs\.?|INR)/i,
    /(?:debited|credited|paid|sent|received|of)\s*(?:Rs\.?|₹|INR)?\s*([0-9,]+)/i,
  ];
  for (const pattern of amountPatterns) {
    const m = text.match(pattern);
    if (m && m[1]) {
      amount = parseFloat(m[1].replace(/,/g, ''));
      if (amount > 0) break;
    }
  }

  // 2. Detect type
  let type = 'expense';
  if (/credited|received|refund|cashback|added to|deposited|received|incoming/i.test(text)) type = 'income';
  if (/debited|paid|sent|transferred to|deducted|spent|payment of|failed|reversed/i.test(text)) type = 'expense';

  // 3. Extract merchant name from common patterns
  let merchant = '';
  const merchantPatterns = [
    /(?:to|at|for)\s+([A-Za-z][A-Za-z0-9\s\-&.]{1,30}?)(?:\s+on\b|\s+via\b|\s+using\b|\s+ref|\.|,|$)/i,
    /UPI[- ](?:to|txn|id)?\s*:?\s*([A-Za-z][A-Za-z0-9\s\-&.]{1,30})/i,
    /merchant[:\s]+([A-Za-z][A-Za-z0-9\s\-&.]{1,30})/i,
    /(?:paid to|send to|transferred to)\s+([A-Za-z][A-Za-z0-9\s\-&.]{1,30})/i,
    /(?:from|via)\s+([A-Za-z][A-Za-z0-9\s\-&.]{2,20})(?:\s+on|\s+at|\.|,|$)/i,
  ];
  for (const pattern of merchantPatterns) {
    const m = text.match(pattern);
    if (m && m[1]) {
      merchant = m[1].trim();
      if (merchant.length > 2) break;
    }
  }

  // 4. Extract date
  let date = new Date().toISOString().slice(0, 10);
  const datePatterns = [
    /(\d{1,2}[-\/]\d{1,2}[-\/]\d{4})/,
    /(\d{1,2}[-\/]\d{1,2}[-\/]\d{2})\b/,
    /(\d{4}-\d{2}-\d{2})/,
    /(\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{4})/i,
  ];
  for (const p of datePatterns) {
    const m = text.match(p);
    if (m) { const d = new Date(m[1]); if (!isNaN(d)) { date = d.toISOString().slice(0, 10); break; } }
  }

  // 5. Detect payment method
  let paymentMethod = 'upi';
  if (/credit card|debit card|card ending/i.test(text)) paymentMethod = 'card';
  if (/cash/i.test(text)) paymentMethod = 'cash';
  if (/neft|imps|rtgs/i.test(text)) paymentMethod = 'bank';

  // 6. Guess category from merchant
  let category = type === 'income' ? 'Other Income' : 'Other Expense';
  const lowerText = text.toLowerCase();
  const lowerMerchant = merchant.toLowerCase();
  for (const [keyword, cat] of Object.entries(MERCHANT_CATEGORY_MAP)) {
    if (lowerMerchant.includes(keyword) || lowerText.includes(keyword)) {
      category = cat;
      break;
    }
  }

  // 7. Build description
  const description = merchant
    ? `${merchant} ${type === 'income' ? 'payment received' : 'payment'}`
    : type === 'income' ? 'UPI credit' : 'UPI payment';

  // 8. Extract UPI reference
  const refMatch = text.match(/(?:ref(?:erence)?(?:\s*no\.?)?|UPI ref|txn\s*id|transaction id)\s*:?\s*([A-Za-z0-9]{6,})/i);
  const upiRef = refMatch ? refMatch[1] : '';

  return { amount, type, category, date, paymentMethod, merchant, description, upiRef };
}

// @desc    Parse CSV and return transactions array
// @route   POST /api/upi/parse-csv
// @access  Private
const parseCSV = (req, res) => {
  try {
    const { csvText } = req.body;
    if (!csvText) return res.status(400).json({ success: false, message: 'No CSV data provided' });

    const lines = csvText.trim().split('\n').filter(l => l.trim());
    if (lines.length < 2) return res.status(400).json({ success: false, message: 'CSV must have a header row and at least one data row' });

    const headers = lines[0].split(',').map(h => h.trim().toLowerCase().replace(/['"]/g, ''));
    const transactions = [];
    const errors = [];

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(',').map(c => c.trim().replace(/['"]/g, ''));
      const row = {};
      headers.forEach((h, idx) => { row[h] = cols[idx] || ''; });

      const amount = parseFloat((row.amount || row.debit || row.credit || '').replace(/[₹,\s]/g, ''));
      if (isNaN(amount) || amount <= 0) { errors.push(`Row ${i}: invalid amount`); continue; }

      const type = row.type || (row.debit ? 'expense' : 'income');
      const category = row.category || (type === 'income' ? 'Other Income' : 'Other Expense');
      const date = row.date ? new Date(row.date).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10);

      transactions.push({
        amount,
        type: type.toLowerCase().includes('expense') || type.toLowerCase().includes('debit') ? 'expense' : 'income',
        category,
        date,
        description: row.description || row.narration || row.remarks || '',
        paymentMethod: row.paymentmethod || row['payment method'] || 'upi',
      });
    }

    res.json({ success: true, transactions, errors, count: transactions.length });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

// @desc    Import parsed transactions in bulk
// @route   POST /api/upi/import
// @access  Private
const importTransactions = (req, res) => {
  try {
    const DB = require('../db');
    const { transactions } = req.body;
    if (!transactions || !Array.isArray(transactions) || transactions.length === 0) {
      return res.status(400).json({ success: false, message: 'No transactions to import' });
    }

    const imported = [];
    for (const t of transactions) {
      if (!t.amount || !t.type || !t.category) continue;
      const txn = DB.insert('transactions', {
        userId: req.user._id,
        amount: parseFloat(t.amount),
        type: t.type,
        category: t.category,
        date: t.date ? new Date(t.date).toISOString() : new Date().toISOString(),
        description: t.description || '',
        paymentMethod: t.paymentMethod || 'upi'
      });
      imported.push(txn);
    }

    res.json({ success: true, count: imported.length, transactions: imported });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

module.exports = { parseSMS, parseCSV, importTransactions };
