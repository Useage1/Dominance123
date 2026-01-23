import { BarChart3, FileText, TrendingUp, Users } from 'lucide-react';
import './CustomPage.css';

export function CustomPage() {
  const features = [
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Deep dive into complex data patterns with our advanced analytics tools.',
    },
    {
      icon: FileText,
      title: 'Custom Reports',
      description: 'Create tailored reports that meet your specific business requirements.',
    },
    {
      icon: TrendingUp,
      title: 'Performance Tracking',
      description: 'Monitor key performance indicators and track progress over time.',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Share insights and collaborate with your team in real-time.',
    },
  ];

  return (
    <div className="custom-page">
      <div className="custom-header">
        <h1 className="custom-title">Custom Solutions</h1>
        <p className="custom-description">
          Tailor your experience with our flexible platform features
        </p>
      </div>

      {/* Hero Section */}
      <div className="custom-hero">
        <div className="custom-hero-content">
          <h2 className="custom-hero-title">
            Build Your Perfect Dashboard
          </h2>
          <p className="custom-hero-text">
            Our customizable platform allows you to create unique experiences tailored to your
            organization's specific needs. Configure layouts, choose data sources, and design
            workflows that work for you.
          </p>
          <button className="custom-hero-button">
            Get Started
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="custom-features-grid">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div key={index} className="custom-feature-card">
              <div className="custom-feature-icon">
                <Icon className="w-6 h-6 text-slate-700" />
              </div>
              <h3 className="custom-feature-title">{feature.title}</h3>
              <p className="custom-feature-description">{feature.description}</p>
            </div>
          );
        })}
      </div>

      {/* Stats Section */}
      <div className="custom-stats">
        <h3 className="custom-stats-title">Platform Statistics</h3>
        <div className="custom-stats-grid">
          {[
            { label: 'Active Users', value: '12,543' },
            { label: 'Reports Generated', value: '48,392' },
            { label: 'Data Points', value: '2.4M' },
            { label: 'Uptime', value: '99.9%' },
          ].map((stat, index) => (
            <div key={index} className="custom-stat-item">
              <div className="custom-stat-value">{stat.value}</div>
              <div className="custom-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
