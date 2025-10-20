import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Stop Thinking About
              <br />
              <span className="gradient-text">Commit Messages</span>
            </h1>
            <p className="hero-subtitle">
              AI-powered commit message generator that helps you write better,
              consistent commits in seconds. Save time and improve your git history.
            </p>
            <div className="hero-cta">
              <button className="btn btn-primary btn-large">
                Start Free Trial
              </button>
              <button className="btn btn-secondary btn-large">
                View Demo
              </button>
            </div>
            <p className="hero-note">
              Free tier: 50 commits/month • No credit card required
            </p>
          </div>

          <div className="hero-demo">
            <div className="terminal">
              <div className="terminal-header">
                <span className="terminal-dot red"></span>
                <span className="terminal-dot yellow"></span>
                <span className="terminal-dot green"></span>
                <span className="terminal-title">Terminal</span>
              </div>
              <div className="terminal-body">
                <div className="terminal-line">
                  <span className="prompt">$</span> commitcraft generate
                </div>
                <div className="terminal-line">
                  <span className="loading">Analyzing changes...</span>
                </div>
                <div className="terminal-line">
                  <span className="success">✓ Generated commit message!</span>
                </div>
                <div className="terminal-line commit-message">
                  <span className="commit-type">feat</span>
                  <span className="commit-scope">(auth)</span>: Add OAuth2 authentication flow
                </div>
                <div className="terminal-line">
                  Quality Score: <span className="score">92/100</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Developers Love CommitCraft</h2>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI-Powered</h3>
              <p>
                Advanced AI analyzes your changes and generates meaningful,
                context-aware commit messages following best practices.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>
                Generate perfect commit messages in seconds. No more staring at
                the terminal trying to think of what to write.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Quality Analytics</h3>
              <p>
                Track commit quality over time, see trends, and improve your
                team's commit message standards.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Conventional Commits</h3>
              <p>
                Automatically follows conventional commit standards with proper
                types, scopes, and formatting.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Team Collaboration</h3>
              <p>
                Team plans include shared templates, quality benchmarks, and
                collaborative insights dashboard.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔌</div>
              <h3>Easy Integration</h3>
              <p>
                CLI tool, web dashboard, and API. Works with your existing
                workflow seamlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>

          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Install CLI</h3>
              <code>npm install -g commitcraft-cli</code>
            </div>

            <div className="step">
              <div className="step-number">2</div>
              <h3>Stage Your Changes</h3>
              <code>git add .</code>
            </div>

            <div className="step">
              <div className="step-number">3</div>
              <h3>Generate & Commit</h3>
              <code>commitcraft generate</code>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="pricing-preview">
        <div className="container">
          <h2 className="section-title">Simple, Transparent Pricing</h2>
          <p className="section-subtitle">
            Start free, upgrade when you need more
          </p>

          <div className="pricing-cards">
            <div className="pricing-card">
              <h3>Free</h3>
              <div className="price">
                <span className="amount">$0</span>
                <span className="period">/month</span>
              </div>
              <ul className="features-list">
                <li>✓ 50 commits/month</li>
                <li>✓ Basic AI generation</li>
                <li>✓ Quality scoring</li>
                <li>✓ Web dashboard</li>
              </ul>
              <button className="btn btn-secondary">Get Started</button>
            </div>

            <div className="pricing-card featured">
              <div className="badge">Most Popular</div>
              <h3>Pro</h3>
              <div className="price">
                <span className="amount">$9</span>
                <span className="period">/month</span>
              </div>
              <ul className="features-list">
                <li>✓ Unlimited commits</li>
                <li>✓ Advanced AI templates</li>
                <li>✓ Custom styles</li>
                <li>✓ Priority support</li>
                <li>✓ Analytics export</li>
              </ul>
              <button className="btn btn-primary">Start Trial</button>
            </div>

            <div className="pricing-card">
              <h3>Team</h3>
              <div className="price">
                <span className="amount">$29</span>
                <span className="period">/user/month</span>
              </div>
              <ul className="features-list">
                <li>✓ Everything in Pro</li>
                <li>✓ Team analytics</li>
                <li>✓ Quality benchmarks</li>
                <li>✓ Shared templates</li>
                <li>✓ SSO support</li>
              </ul>
              <button className="btn btn-secondary">Contact Sales</button>
            </div>
          </div>

          <Link to="/pricing" className="view-all-plans">
            View all plans and features →
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Write Better Commits?</h2>
          <p>Join thousands of developers using CommitCraft</p>
          <button className="btn btn-primary btn-large">
            Start Free Today
          </button>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
