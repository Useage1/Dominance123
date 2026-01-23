import { Box, Typography, Button } from '@mui/material';
import { ErrorOutline } from '@mui/icons-material';
import './PageNotFound.css';

interface PageNotFoundProps {
  pageName?: string;
  onNavigateHome: () => void;
}

export function PageNotFound({ pageName, onNavigateHome }: PageNotFoundProps) {
  return (
    <Box className="page-not-found">
      <ErrorOutline className="error-icon" />
      <Typography variant="h4" className="error-title">
        Page Not Found
      </Typography>
      <Typography variant="body1" className="error-message">
        {pageName ? (
          <>The page "<strong>{pageName}</strong>" does not exist.</>
        ) : (
          'The page you are looking for does not exist.'
        )}
      </Typography>
      <Button
        variant="contained"
        color="primary"
        onClick={onNavigateHome}
        className="home-button"
      >
        Go to Executive Dashboard
      </Button>
    </Box>
  );
}
