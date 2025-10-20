const express = require('express');
const router = express.Router();

/**
 * GET /api/subscription/plans
 * Get available subscription plans
 */
router.get('/plans', (req, res) => {
  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: 0,
      interval: 'month',
      features: [
        '50 commits per month',
        'Basic commit generation',
        'Quality scoring',
        'Web dashboard access'
      ],
      limits: {
        commits: 50,
        repositories: 3
      }
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 9,
      interval: 'month',
      features: [
        'Unlimited commits',
        'Advanced AI templates',
        'Custom commit styles',
        'Priority support',
        'Analytics export',
        'CLI tool access'
      ],
      limits: {
        commits: -1, // unlimited
        repositories: -1
      },
      popular: true
    },
    {
      id: 'team',
      name: 'Team',
      price: 29,
      interval: 'month',
      pricePerUser: true,
      features: [
        'Everything in Pro',
        'Team analytics dashboard',
        'Quality benchmarking',
        'Team insights & reports',
        'Commit guidelines enforcement',
        'Shared templates',
        'SSO support'
      ],
      limits: {
        commits: -1,
        repositories: -1,
        teamMembers: -1
      }
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: null,
      customPricing: true,
      features: [
        'Everything in Team',
        'Custom AI model training',
        'On-premise deployment',
        'SLA guarantee',
        'Dedicated support',
        'Custom integrations',
        'Advanced security'
      ],
      contactSales: true
    }
  ];

  res.json({ success: true, plans });
});

/**
 * POST /api/subscription/checkout
 * Create checkout session for subscription
 */
router.post('/checkout', async (req, res) => {
  try {
    const { planId } = req.body;

    // In production: create Stripe checkout session
    // For demo, return mock checkout URL

    const mockCheckoutUrl = `https://checkout.commitcraft.com/subscribe/${planId}?session_id=mock_${Date.now()}`;

    res.json({
      success: true,
      checkoutUrl: mockCheckoutUrl,
      message: 'Redirect user to checkout'
    });
  } catch (error) {
    console.error('Checkout error:', error);
    res.status(500).json({ error: 'Failed to create checkout session' });
  }
});

/**
 * POST /api/subscription/upgrade
 * Upgrade user subscription
 */
router.post('/upgrade', async (req, res) => {
  try {
    const { planId } = req.body;

    // In production: handle Stripe subscription upgrade

    res.json({
      success: true,
      message: `Successfully upgraded to ${planId}`,
      newLimits: planId === 'pro' ? { commits: -1 } : { commits: -1, teamFeatures: true }
    });
  } catch (error) {
    console.error('Upgrade error:', error);
    res.status(500).json({ error: 'Failed to upgrade subscription' });
  }
});

/**
 * GET /api/subscription/usage
 * Get current usage statistics
 */
router.get('/usage', (req, res) => {
  res.json({
    success: true,
    usage: {
      commits: {
        used: 15,
        limit: 50,
        percentage: 30
      },
      repositories: {
        used: 2,
        limit: 3
      },
      subscription: 'free',
      billingCycle: {
        start: '2025-10-01',
        end: '2025-10-31',
        daysRemaining: 11
      }
    }
  });
});

module.exports = router;
