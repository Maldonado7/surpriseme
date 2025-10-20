import React, { useState } from 'react';
import './Dashboard.css';

function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data
  const stats = {
    totalCommits: 127,
    averageQuality: 82,
    currentStreak: 7,
    subscription: 'free',
    usage: { used: 15, limit: 50 }
  };

  const recentCommits = [
    {
      id: 1,
      message: 'feat(auth): Add OAuth2 authentication flow',
      quality: 92,
      repo: 'web-app',
      time: '2 hours ago'
    },
    {
      id: 2,
      message: 'fix: Resolve memory leak in data processor',
      quality: 88,
      repo: 'api-service',
      time: '5 hours ago'
    },
    {
      id: 3,
      message: 'docs: Update API documentation',
      quality: 75,
      repo: 'api-service',
      time: '1 day ago'
    }
  ];

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h1>Welcome back!</h1>
            <p className="subtitle">Here's your commit activity overview</p>
          </div>
          <div className="header-actions">
            <button className="btn btn-secondary">CLI Setup</button>
            {stats.subscription === 'free' && (
              <button className="btn btn-primary">Upgrade to Pro</button>
            )}
          </div>
        </div>

        {/* Usage Warning for Free Tier */}
        {stats.subscription === 'free' && stats.usage.used / stats.usage.limit > 0.8 && (
          <div className="alert alert-warning">
            <strong>Usage Alert:</strong> You've used {stats.usage.used} of {stats.usage.limit} commits this month.
            <a href="/pricing"> Upgrade to Pro</a> for unlimited commits.
          </div>
        )}

        {/* Stats Overview */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📝</div>
            <div className="stat-content">
              <div className="stat-label">Total Commits</div>
              <div className="stat-value">{stats.totalCommits}</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-content">
              <div className="stat-label">Avg Quality</div>
              <div className="stat-value">{stats.averageQuality}/100</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🔥</div>
            <div className="stat-content">
              <div className="stat-label">Current Streak</div>
              <div className="stat-value">{stats.currentStreak} days</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <div className="stat-label">Usage</div>
              <div className="stat-value">
                {stats.usage.used}/{stats.usage.limit}
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${(stats.usage.used / stats.usage.limit) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button
            className={`tab ${activeTab === 'commits' ? 'active' : ''}`}
            onClick={() => setActiveTab('commits')}
          >
            Recent Commits
          </button>
          <button
            className={`tab ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            Analytics
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'overview' && (
            <div className="overview-section">
              <div className="card">
                <h3>Quick Actions</h3>
                <div className="quick-actions">
                  <button className="action-btn">
                    <span className="action-icon">🚀</span>
                    <span>Generate Commit</span>
                  </button>
                  <button className="action-btn">
                    <span className="action-icon">📖</span>
                    <span>View Docs</span>
                  </button>
                  <button className="action-btn">
                    <span className="action-icon">🔑</span>
                    <span>API Keys</span>
                  </button>
                  <button className="action-btn">
                    <span className="action-icon">⚙️</span>
                    <span>Settings</span>
                  </button>
                </div>
              </div>

              <div className="card">
                <h3>Commit Quality Trend</h3>
                <div className="chart-placeholder">
                  <svg viewBox="0 0 400 200" className="simple-chart">
                    <polyline
                      points="0,120 50,100 100,80 150,110 200,70 250,60 300,50 350,65 400,40"
                      fill="none"
                      stroke="url(#gradient)"
                      strokeWidth="3"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#667eea" />
                        <stop offset="100%" stopColor="#764ba2" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <p className="chart-label">Your quality score is trending upward!</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'commits' && (
            <div className="commits-section">
              <div className="card">
                <h3>Recent Commits</h3>
                <div className="commits-list">
                  {recentCommits.map((commit) => (
                    <div key={commit.id} className="commit-item">
                      <div className="commit-info">
                        <div className="commit-message">{commit.message}</div>
                        <div className="commit-meta">
                          <span className="commit-repo">{commit.repo}</span>
                          <span className="commit-time">{commit.time}</span>
                        </div>
                      </div>
                      <div className="commit-quality">
                        <div className={`quality-badge quality-${getQualityClass(commit.quality)}`}>
                          {commit.quality}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="analytics-section">
              <div className="card">
                <h3>Commit Types Distribution</h3>
                <div className="commit-types">
                  <div className="type-bar">
                    <span className="type-label">feat</span>
                    <div className="bar" style={{ width: '45%', background: '#667eea' }}></div>
                    <span className="type-count">45</span>
                  </div>
                  <div className="type-bar">
                    <span className="type-label">fix</span>
                    <div className="bar" style={{ width: '32%', background: '#f59e0b' }}></div>
                    <span className="type-count">32</span>
                  </div>
                  <div className="type-bar">
                    <span className="type-label">refactor</span>
                    <div className="bar" style={{ width: '22%', background: '#8b5cf6' }}></div>
                    <span className="type-count">22</span>
                  </div>
                  <div className="type-bar">
                    <span className="type-label">docs</span>
                    <div className="bar" style={{ width: '18%', background: '#10b981' }}></div>
                    <span className="type-count">18</span>
                  </div>
                  <div className="type-bar">
                    <span className="type-label">test</span>
                    <div className="bar" style={{ width: '10%', background: '#ef4444' }}></div>
                    <span className="type-count">10</span>
                  </div>
                </div>
              </div>

              {stats.subscription === 'free' && (
                <div className="card upgrade-prompt">
                  <h3>🔒 Unlock Advanced Analytics</h3>
                  <p>Get detailed insights with Team or Enterprise plans:</p>
                  <ul>
                    <li>Team performance benchmarks</li>
                    <li>Quality trends over time</li>
                    <li>Repository comparisons</li>
                    <li>Export reports</li>
                  </ul>
                  <button className="btn btn-primary">Upgrade Now</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function getQualityClass(score) {
  if (score >= 90) return 'excellent';
  if (score >= 75) return 'good';
  if (score >= 60) return 'fair';
  return 'poor';
}

export default Dashboard;
