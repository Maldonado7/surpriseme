const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');

// Mock auth middleware for demo
const authMiddleware = (req, res, next) => {
  // In production, verify JWT token
  req.user = { id: 'demo-user', subscription: 'free', commitCount: 0, commitLimit: 50 };
  next();
};

/**
 * POST /api/commits/generate
 * Generate a commit message from git diff
 */
router.post('/generate', authMiddleware, async (req, res) => {
  try {
    const { diff, style = 'conventional', length = 'medium' } = req.body;

    if (!diff) {
      return res.status(400).json({ error: 'Git diff is required' });
    }

    // Check usage limits (freemium enforcement)
    if (req.user.subscription === 'free' && req.user.commitCount >= req.user.commitLimit) {
      return res.status(403).json({
        error: 'Free tier limit reached',
        message: `You've reached your limit of ${req.user.commitLimit} commits. Upgrade to Pro for unlimited commits!`,
        upgradeUrl: '/pricing'
      });
    }

    // Generate commit message using AI
    const result = await aiService.generateCommitMessage(diff, { style, length });

    // In production, increment user's commit count in database
    // await User.findByIdAndUpdate(req.user.id, { $inc: { commitCount: 1 } });

    res.json({
      success: true,
      commit: result.message,
      qualityScore: result.qualityScore,
      suggestions: result.suggestions,
      usage: {
        current: req.user.commitCount + 1,
        limit: req.user.commitLimit,
        subscription: req.user.subscription
      }
    });
  } catch (error) {
    console.error('Commit generation error:', error);
    res.status(500).json({ error: 'Failed to generate commit message' });
  }
});

/**
 * POST /api/commits/analyze
 * Analyze a commit message quality
 */
router.post('/analyze', authMiddleware, async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Commit message is required' });
    }

    const qualityScore = aiService.calculateQualityScore(message);
    const suggestions = aiService.generateSuggestions(message, qualityScore);

    res.json({
      success: true,
      qualityScore,
      suggestions,
      grade: qualityScore >= 90 ? 'A' : qualityScore >= 75 ? 'B' : qualityScore >= 60 ? 'C' : 'D'
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Failed to analyze commit message' });
  }
});

module.exports = router;
