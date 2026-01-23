import { Box, Typography, Link, Grid } from '@mui/material';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import './ExecutiveDashboard.css';

export function ExecutiveDashboard() {
  return (
    <Box className="executive-dashboard">
      {/* First Row */}
      <Grid container spacing={3} className="dashboard-section">
        <Grid item xs={12} md={6}>
          <Typography variant="h4" className="dashboard-title">
            Value Stream Visibility Tool (VSVT)<br/>
            BT&E Defense & Commercial
          </Typography>
          <Typography variant="h5" className="dashboard-subtitle">
            Line Of Balance, Schedule, & Analytics
          </Typography>
          
          <Typography variant="h6" className="dashboard-section-title">
            Login and Select a Project To Request Access
          </Typography>
          <Box className="dashboard-link-container">
            <Link href="/login" className="dashboard-link">
              Login To Access
            </Link>
          </Box>
          
          <Typography className="dashboard-text">
            A single integrated solution for the Product Test Life Cycle (PTLC).<br/>
            The Line of Balance and analytics suite that delivers products aligned with customer requirements.
          </Typography>
        </Grid>
        
        <Grid item xs={12} md={6} className="dashboard-image-container">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YWx1ZSUyMHN0cmVhbSUyMG1hbnVmYWN0dXJpbmd8ZW58MXx8fHwxNzM3MzU5MjA4fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Design Build Value Stream"
            title="Design Build Value Stream"
            className="dashboard-image"
          />
        </Grid>
      </Grid>

      {/* Second Row */}
      <Grid container spacing={3} className="dashboard-section">
        <Grid item xs={12} md={6}>
          <Typography variant="h5" className="dashboard-business-title">
            Business Solution Statement
          </Typography>
          <Box className="dashboard-business-text">
            <Typography paragraph>
              Integrates with Air Dominance systems for building Line of Balance, Schedule, & Analytics.
            </Typography>
            <Typography paragraph>
              Enable team collaboration spanning Labs, Sites, Projects, Programs, Tests, and Org. Structure.
            </Typography>
            <Typography paragraph>
              Roles Supported are IE, DE, ME, SM/SCA, MMO, Fabrication, and Additive Manufacturing.
            </Typography>
            <Typography paragraph>
              Encourage standards within the integrated systems and allow for custom business requirements.
            </Typography>
            <Typography paragraph>
              Decoupling from systems allowing remapping & integration, lower the risk of adding more tools.
            </Typography>
          </Box>
          
          <Box className="dashboard-links-container">
            <Typography variant="h6" className="dashboard-link-item">
              <Link 
                href="https://apps.high.powerapps.us/play/e/default-bcf48bba-4d6f-4dee-a0d2-7df59cc36629/a/6c2d333f-9a0d-4d24-972e-bebc7fba70ba?tenantId=bcf48bba-4d6f-4dee-a0d2-7df59cc36629&hint=3c3792f6-9f9a-4d8f-8b49-6d227a273bf0&sourcetime=1753726008294" 
                target="_blank"
                rel="noopener noreferrer"
                className="dashboard-link"
              >
                Report An Issue, Suggestion or New Feature (Speak!)
              </Link>
            </Typography>
            
            <Typography variant="h6" className="dashboard-link-item">
              <Link 
                href="https://explorer.web.com/#!/hubs/value-stream-visibility-tool-requests?view=Default%20View" 
                target="_blank"
                rel="noopener noreferrer"
                className="dashboard-link"
              >
                Check Our Roadmap, Features, and Open Issues (Listening!)
              </Link>
            </Typography>
          </Box>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Typography variant="h5" className="dashboard-features-title">Key Features</Typography>
          <Box className="dashboard-features-list">
            <Typography>1) Viewing of jobs by dates and milestones for management</Typography>
            <Typography>2) Provides drawing, parts and planning status</Typography>
            <Typography>3) Shows which jobs are full kit, which are being held and associated details</Typography>
            <Typography>4) Pulls data from multiple sources E-part, GOLD, MESci, CMES, BLIS, IRCS, ETS (Cost Tracking)</Typography>
            <Typography>5) Used to create the manufacturing build plan</Typography>
            <Typography>6) Linked to the shop priority board and can notify mechanics when jobs are ready to start</Typography>
            <Typography>7) Information for scheduling and estimate completion dates</Typography>
            <Typography>8) E-PARTS Data Warehouse and Visualizations</Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
