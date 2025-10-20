import React, { useState } from 'react';
import './Pricing.css';

function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: { monthly: 0, yearly: 0 },
      description: 'Perfect for trying out CommitCraft',
      features: [
        { text: '50 commits per month', included: true },
        { text: 'Basic AI commit generation', included: true },
        { text: 'Quality scoring', included: true },
        { text: 'Web dashboard access', included: true },
        { text: '3 repositories', included: true },
        { text: 'CLI tool access', included: false },
        { text: 'Advanced templates', included: false },
        { text: 'Priority support', included: false }
      ],
      cta: 'Get Started',
      popular: false
    },
    {
      id: 'pro',
      name: 'Pro',
      price: { monthly: 9, yearly: 90 },
      description: 'For individual developers',
      features: [
        { text: 'Unlimited commits', included: true },
        { text: 'Advanced AI templates', included: true },
        { text: 'Custom commit styles', included: true },
        { text: 'CLI tool access', included: true },
        { text: 'Priority support', included: true },
        { text: 'Analytics export', included: true },
        { text: 'Unlimited repositories', included: true },
        { text: 'API access', included: true }
      ],
      cta: 'Start Free Trial',
      popular: true,
      savings: billingPeriod === 'yearly' ? 'Save $18/year' : null
    },
    {
      id: 'team',
      name: 'Team',
      price: { monthly: 29, yearly: 290 },
      description: 'For development teams',
      pricePerUser: true,
      features: [
        { text: 'Everything in Pro', included: true },
        { text: 'Team analytics dashboard', included: true },
        { text: 'Quality benchmarking', included: true },
        { text: 'Team insights & reports', included: true },
        { text: 'Commit guidelines enforcement', included: true },
        { text: 'Shared templates library', included: true },
        { text: 'SSO support (SAML)', included: true },
        { text: 'Advanced security features', included: true }
      ],
      cta: 'Start Free Trial',
      popular: false,
      savings: billingPeriod === 'yearly' ? 'Save $58/user/year' : null
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: null,
      description: 'For large organizations',
      features: [
        { text: 'Everything in Team', included: true },
        { text: 'Custom AI model training', included: true },
        { text: 'On-premise deployment option', included: true },
        { text: 'SLA guarantee (99.9% uptime)', included: true },
        { text: 'Dedicated support engineer', included: true },
        { text: 'Custom integrations', included: true },
        { text: 'Advanced compliance & security', included: true },
        { text: 'Volume discounts available', included: true }
      ],
      cta: 'Contact Sales',
      popular: false
    }
  ];

  return (
    <div className="pricing-page">
      <div className="container">
        <div className="pricing-header">
          <h1 className="pricing-title">
            Simple, Transparent <span className="gradient-text">Pricing</span>
          </h1>
          <p className="pricing-subtitle">
            Choose the plan that fits your needs. All plans include a 14-day free trial.
          </p>

          <div className="billing-toggle">
            <button
              className={`toggle-btn ${billingPeriod === 'monthly' ? 'active' : ''}`}
              onClick={() => setBillingPeriod('monthly')}
            >
              Monthly
            </button>
            <button
              className={`toggle-btn ${billingPeriod === 'yearly' ? 'active' : ''}`}
              onClick={() => setBillingPeriod('yearly')}
            >
              Yearly
              <span className="savings-badge">Save 17%</span>
            </button>
          </div>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`pricing-plan ${plan.popular ? 'popular' : ''}`}
            >
              {plan.popular && <div className="popular-badge">Most Popular</div>}

              <div className="plan-header">
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>

                <div className="plan-price">
                  {plan.price ? (
                    <>
                      <span className="price-amount">
                        ${plan.price[billingPeriod]}
                      </span>
                      <span className="price-period">
                        /{billingPeriod === 'monthly' ? 'month' : 'year'}
                        {plan.pricePerUser && '/user'}
                      </span>
                      {plan.savings && billingPeriod === 'yearly' && (
                        <div className="plan-savings">{plan.savings}</div>
                      )}
                    </>
                  ) : (
                    <span className="price-custom">Custom Pricing</span>
                  )}
                </div>
              </div>

              <div className="plan-features">
                {plan.features.map((feature, index) => (
                  <div key={index} className="feature-item">
                    <span className={`feature-icon ${feature.included ? 'included' : 'excluded'}`}>
                      {feature.included ? '✓' : '✗'}
                    </span>
                    <span className={feature.included ? '' : 'feature-disabled'}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <button className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'} plan-cta`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h2 className="section-title">Frequently Asked Questions</h2>

          <div className="faq-grid">
            <div className="faq-item">
              <h3>How does the free trial work?</h3>
              <p>
                All paid plans include a 14-day free trial with full access to all features.
                No credit card required to start. Cancel anytime during the trial period.
              </p>
            </div>

            <div className="faq-item">
              <h3>Can I change plans later?</h3>
              <p>
                Yes! You can upgrade or downgrade your plan at any time. Changes take effect
                immediately, and we'll prorate the charges accordingly.
              </p>
            </div>

            <div className="faq-item">
              <h3>What payment methods do you accept?</h3>
              <p>
                We accept all major credit cards (Visa, MasterCard, American Express) and
                support invoicing for Enterprise customers.
              </p>
            </div>

            <div className="faq-item">
              <h3>Is there a volume discount?</h3>
              <p>
                Yes! Enterprise customers with large teams can contact our sales team for
                custom pricing and volume discounts.
              </p>
            </div>

            <div className="faq-item">
              <h3>What happens when I hit the free tier limit?</h3>
              <p>
                When you reach 50 commits, you'll be prompted to upgrade. You can continue
                next month or upgrade to Pro for unlimited commits anytime.
              </p>
            </div>

            <div className="faq-item">
              <h3>Do you offer refunds?</h3>
              <p>
                Yes, we offer a 30-day money-back guarantee on all paid plans. If you're not
                satisfied, contact us for a full refund.
              </p>
            </div>
          </div>
        </div>

        {/* ROI Calculator */}
        <div className="roi-section">
          <h2 className="section-title">Calculate Your ROI</h2>
          <div className="roi-calculator card">
            <div className="roi-inputs">
              <div className="roi-input-group">
                <label>Team Size</label>
                <input type="number" defaultValue="5" min="1" max="1000" />
              </div>
              <div className="roi-input-group">
                <label>Commits per day (per dev)</label>
                <input type="number" defaultValue="10" min="1" max="50" />
              </div>
              <div className="roi-input-group">
                <label>Time saved per commit (seconds)</label>
                <input type="number" defaultValue="30" min="10" max="120" />
              </div>
            </div>

            <div className="roi-results">
              <div className="roi-stat">
                <div className="roi-value">25 hours</div>
                <div className="roi-label">Saved per month</div>
              </div>
              <div className="roi-stat">
                <div className="roi-value">$2,500</div>
                <div className="roi-label">Value generated</div>
              </div>
              <div className="roi-stat">
                <div className="roi-value">17x</div>
                <div className="roi-label">Return on investment</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="pricing-cta">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of developers writing better commits with AI</p>
          <button className="btn btn-primary btn-large">Start Your Free Trial</button>
          <p className="cta-note">No credit card required • 14-day free trial • Cancel anytime</p>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
