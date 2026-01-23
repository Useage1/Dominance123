import { Tile } from '../Tile/Tile';
import './ReportsPage.css';

interface ReportData {
  id: number;
  image: string;
  title: string;
  details: string;
  description: string;
}

interface ReportsPageProps {
  onTileClick?: (report: ReportData) => void;
}

export function ReportsPage({ onTileClick }: ReportsPageProps) {
  const reportsData: ReportData[] = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGFuYWx5dGljcyUyMGRhc2hib2FyZHxlbnwxfHx8fDE3Njg4ODY5MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Quarterly Analytics Report',
      details: 'Q4 2025 Performance Overview',
      description: 'Comprehensive analysis of key performance indicators, revenue trends, and market insights for the fourth quarter.',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1616386261012-8a328c89d5b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNobm9sb2d5JTIwb2ZmaWNlfGVufDF8fHx8MTc2ODg5NjYyOXww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Technology Infrastructure Review',
      details: 'January 2026 System Assessment',
      description: 'Detailed evaluation of current technology stack, infrastructure performance, and recommendations for optimization.',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbnxlbnwxfHx8fDE3Njg4NTUzMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Data Visualization Dashboard',
      details: 'Real-time Metrics & Trends',
      description: 'Interactive dashboard showcasing real-time business metrics, customer analytics, and operational efficiency data.',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1608908272009-5834650fb600?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzY4ODI2NzQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Workplace Efficiency Study',
      details: 'Employee Productivity Analysis',
      description: 'Research findings on workplace productivity factors, collaboration patterns, and recommendations for improvement.',
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1614020661498-fef5b2293108?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc2ODg2MzcwNXww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Digital Transformation Report',
      details: '2026 Strategic Initiatives',
      description: 'Strategic roadmap for digital transformation, including technology adoption, process automation, and innovation goals.',
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1642522029691-029b5a432954?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtZWV0aW5nfGVufDF8fHx8MTc2ODg1MTEyOXww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Stakeholder Meeting Summary',
      details: 'Executive Board Review',
      description: 'Key outcomes from quarterly stakeholder meetings, strategic decisions, and action items for upcoming initiatives.',
    },
  ];

  return (
    <div className="reports-page">
      <div className="reports-header">
        <h1 className="reports-title">Reports</h1>
        <p className="reports-description">
          Browse through our comprehensive collection of reports and analytics
        </p>
      </div>

      <div className="reports-grid">
        {reportsData.map((report) => (
          <Tile
            key={report.id}
            image={report.image}
            title={report.title}
            details={report.details}
            description={report.description}
            onClick={() => onTileClick?.(report)}
          />
        ))}
      </div>
    </div>
  );
}
