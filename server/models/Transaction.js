const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  amount: {
    type: Number,
    required: [true, 'Please provide an amount'],
    min: [0.01, 'Amount must be positive']
  },
  type: {
    type: String,
    enum: ['income', 'expense'],
    required: [true, 'Please specify income or expense']
  },
  category: {
    type: String,
    required: [true, 'Please provide a category'],
    enum: [
      'Salary', 'Freelance', 'Investment', 'Gift', 'Other Income',
      'Food', 'Travel', 'Bills', 'Shopping', 'Entertainment',
      'Healthcare', 'Education', 'Rent', 'Utilities', 'Other Expense'
    ]
  },
  date: {
    type: Date,
    default: Date.now
  },
  description: {
    type: String,
    trim: true,
    maxlength: [200, 'Description cannot exceed 200 characters']
  }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', TransactionSchema);
