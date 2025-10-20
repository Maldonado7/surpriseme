const express = require('express');
const router = express.Router();

/**
 * GET /api/analytics/dashboard
 * Get user's commit analytics
 */
router.get('/dashboard', async (req, res) => {
  try {
    // In production, query database for user's actual stats
    // This is demo data showing what the analytics would look like

    const mockAnalytics = {
      overview: {
        totalCommits: 127,
        averageQuality: 82,
        currentStreak: 7,
        topRepository: 'web-app'
      },
      qualityTrend: [
        { date: '2025-10-13', score: 78 },
        { date: '2025-10-14', score: 81 },
        { date: '2025-10-15', score: 85 },
        { date: '2025-10-16', score: 79 },
        { date: '2025-10-17', score: 84 },
        { date: '2025-10-18', score: 88 },
        { date: '2025-10-19', score: 82 }
      ],
      commitTypes: [
        { type: 'feat', count: 45 },
        { type: 'fix', count: 32 },
        { type: 'docs', count: 18 },
        { type: 'refactor', count: 22 },
        { type: 'test', count: 10 }
      ],
      topRepositories: [
        { name: 'web-app', commits: 56, avgQuality: 85 },
        { name: 'api-service', commits: 41, avgQuality: 80 },
        { name: 'mobile-app', commits: 30, avgQuality: 78 }
      ],
      recentCommits: [
        {
          id: '1',
          message: 'feat(auth): Add OAuth2 authentication flow',
          quality: 92,
          repository: 'web-app',
          timestamp: '2025-10-19T14:30:00Z'
        },
        {
          id: '2',
          message: 'fix: Resolve memory leak in data processor',
          quality: 88,
          repository: 'api-service',
          timestamp: '2025-10-19T11:15:00Z'
        },
        {
          id: '3',
          message: 'docs: Update API documentation',
          quality: 75,
          repository: 'api-service',
          timestamp: '2025-10-18T16:45:00Z'
        }
      ]
    };

    res.json({
      success: true,
      analytics: mockAnalytics
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

/**
 * GET /api/analytics/team
 * Get team analytics (Team/Enterprise tier only)
 */
router.get('/team', async (req, res) => {
  try {
    // Check if user has team/enterprise subscription
    const subscription = 'free'; // In production, get from auth middleware

    if (subscription === 'free' || subscription === 'pro') {
      return res.status(403).json({
        error: 'Team analytics require Team or Enterprise subscription',
        upgradeUrl: '/pricing'
      });
    }

    // Return team analytics
    res.json({
      success: true,
      teamAnalytics: {
        members: 12,
        totalCommits: 1547,
        averageQuality: 81,
        topContributors: [
          { name: 'Alice Dev', commits: 234, avgQuality: 89 },
          { name: 'Bob Code', commits: 198, avgQuality: 85 },
          { name: 'Carol Eng', commits: 176, avgQuality: 82 }
        ]
      }
    });
  } catch (error) {
    console.error('Team analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch team analytics' });
  }
});

module.exports = router;
