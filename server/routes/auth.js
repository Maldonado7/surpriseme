const express = require('express');
const router = express.Router();
const crypto = require('crypto');

/**
 * POST /api/auth/register
 * Register a new user
 */
router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    // Validate input
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // In production: hash password, save to database, etc.
    // For demo, return mock response
    const apiKey = crypto.randomBytes(32).toString('hex');

    res.json({
      success: true,
      user: {
        id: 'demo-user-' + Date.now(),
        email,
        name,
        subscription: 'free',
        apiKey,
        commitLimit: 50
      },
      message: 'Account created successfully! Save your API key.'
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

/**
 * POST /api/auth/login
 * Login user
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // In production: verify password, create JWT, etc.
    res.json({
      success: true,
      token: 'demo-jwt-token-' + Date.now(),
      user: {
        email,
        name: 'Demo User',
        subscription: 'free',
        commitCount: 15,
        commitLimit: 50
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

/**
 * GET /api/auth/me
 * Get current user info
 */
router.get('/me', (req, res) => {
  res.json({
    success: true,
    user: {
      id: 'demo-user',
      email: 'demo@commitcraft.com',
      name: 'Demo User',
      subscription: 'free',
      commitCount: 15,
      commitLimit: 50,
      apiKey: 'demo-api-key-xxx'
    }
  });
});

module.exports = router;
