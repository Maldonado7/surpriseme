const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  subscription: {
    type: String,
    enum: ['free', 'pro', 'team', 'enterprise'],
    default: 'free'
  },
  apiKey: {
    type: String,
    unique: true
  },
  commitCount: {
    type: Number,
    default: 0
  },
  commitLimit: {
    type: Number,
    default: 50 // Free tier limit
  },
  stripeCustomerId: String,
  stripeSubscriptionId: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', userSchema);
