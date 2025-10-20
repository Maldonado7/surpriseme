const mongoose = require('mongoose');

const commitSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  repositoryName: String,
  diff: String,
  generatedMessage: {
    type: String,
    required: true
  },
  wasUsed: {
    type: Boolean,
    default: false
  },
  filesChanged: [String],
  linesAdded: Number,
  linesDeleted: Number,
  qualityScore: {
    type: Number,
    min: 0,
    max: 100
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Commit', commitSchema);
