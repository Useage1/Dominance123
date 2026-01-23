import { useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline, Box } from '@mui/material';
import { DynamicNavigation } from './components/DynamicNavigation/DynamicNavigation';
import { ExecutiveDashboard } from './components/ExecutiveDashboard/ExecutiveDashboard';
import { SubmitWorkRequestDialog } from './components/SubmitWorkRequestDialog/SubmitWorkRequestDialog';
import { PageNotFound } from './components/PageNotFound/PageNotFound';
import { LineOfBalancePage } from './pages/LineOfBalancePage';
import { ReportsPage } from './components/ReportsPage/ReportsPage';
import { CustomPage } from './components/CustomPage/CustomPage';
import { ManageDashboard } from './components/ManageDashboard/ManageDashboard';
import { appData } from './data/data';

const theme = createTheme({
  typography: {
    fontSize: 13,
    h1: { fontSize: '1.75rem' },
    h2: { fontSize: '1.5rem' },
    h3: { fontSize: '1.25rem' },
    h4: { fontSize: '1.125rem' },
    h5: { fontSize: '1rem' },
    h6: { fontSize: '0.938rem' },
    body1: { fontSize: '0.875rem' },
    body2: { fontSize: '0.813rem' },
  },
  spacing: 4,
});

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('Executive Dashboard');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handlePageChange = (page: string) => {
    if (page === 'Submit Work Request') {
      setIsDialogOpen(true);
    } else {
      setCurrentPage(page);
    }
  };

  const handleNavigateHome = () => {
    setCurrentPage('Executive Dashboard');
  };

  const validPages = appData.menuData.map(item => item.PageNameId);
  const isValidPage = validPages.includes(currentPage);

  const renderPage = () => {
    if (!isValidPage && currentPage !== 'Executive Dashboard') {
      return <PageNotFound pageName={currentPage} onNavigateHome={handleNavigateHome} />;
    }

    switch (currentPage) {
      case 'Executive Dashboard':
        return <ExecutiveDashboard />;
      
      // Line of Balance Pages
      case 'Drawing Line Of Balance':
      case 'Part Demand Line Of Balance':
      case 'Planning Line Of Balance':
      case 'Part Status Line Of Balance':
      case 'Kitting Line Of Balance':
      case 'FabInstallation':
        return <LineOfBalancePage title={currentPage} />;
      
      // Reports Pages
      case 'Schedule/Cost':
      case 'Quality':
      case 'Parts':
      case 'Business Partner':
        return <ReportsPage onTileClick={() => console.log('Tile clicked')} />;
      
      // Other Pages
      case 'Manage Dashboards':
        return <ManageDashboard />;
      
      case 'My Work In Progress':
      case 'My Daily ETS Export':
      case 'Earned Value Management':
      case 'BLIS Upload':
      case 'ETS Auditor':
      case 'Manage Work Centers':
      case 'User Access':
      case 'Training':
        return <CustomPage />;
      
      default:
        return <PageNotFound pageName={currentPage} onNavigateHome={handleNavigateHome} />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: '#fafafa' }}>
        <DynamicNavigation
          currentPage={currentPage}
          onPageChange={handlePageChange}
        />
        
        <Box component="main">
          {renderPage()}
        </Box>

        <SubmitWorkRequestDialog
          open={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
        />
      </Box>
    </ThemeProvider>
  );
}