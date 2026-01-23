import { Settings, Layout, Palette, Database } from 'lucide-react';
import './ManageDashboard.css';

export function ManageDashboard() {
  const managementOptions = [
    {
      icon: Layout,
      title: 'Layout Configuration',
      description: 'Customize your dashboard layout and arrange widgets to suit your workflow.',
    },
    {
      icon: Palette,
      title: 'Theme Settings',
      description: 'Personalize colors, fonts, and visual preferences for your dashboard.',
    },
    {
      icon: Database,
      title: 'Data Sources',
      description: 'Connect and manage data sources for your reports and analytics.',
    },
    {
      icon: Settings,
      title: 'General Settings',
      description: 'Configure notifications, preferences, and account settings.',
    },
  ];

  return (
    <div className="manage-dashboard">
      <div className="manage-header">
        <h1 className="manage-title">Manage Dashboard</h1>
        <p className="manage-description">
          Configure and customize your dashboard settings and preferences
        </p>
      </div>

      <div className="manage-grid">
        {managementOptions.map((option, index) => {
          const Icon = option.icon;
          return (
            <div key={index} className="manage-option-card">
              <div className="manage-option-content">
                <div className="manage-option-icon">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="manage-option-text">
                  <h3 className="manage-option-title">{option.title}</h3>
                  <p className="manage-option-description">{option.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="manage-actions">
        <h3 className="manage-actions-title">Quick Actions</h3>
        <div className="manage-actions-buttons">
          <button className="manage-button-primary">
            Save Changes
          </button>
          <button className="manage-button-secondary">
            Reset to Default
          </button>
          <button className="manage-button-secondary">
            Export Settings
          </button>
          <button className="manage-button-secondary">
            Import Settings
          </button>
        </div>
      </div>
    </div>
  );
}
