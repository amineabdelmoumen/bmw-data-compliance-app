import { Alert, AlertTitle, Box, Button } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';

interface ErrorDisplayProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

/**
 * Displays error messages with optional retry functionality.
 */
export const ErrorDisplay = ({ 
  title = 'Error', 
  message, 
  onRetry 
}: ErrorDisplayProps) => {
  return (
    <Box className="p-4">
      <Alert 
        severity="error"
        action={
          onRetry && (
            <Button
              color="inherit"
              size="small"
              startIcon={<RefreshIcon />}
              onClick={onRetry}
            >
              Retry
            </Button>
          )
        }
      >
        <AlertTitle>{title}</AlertTitle>
        {message}
      </Alert>
    </Box>
  );
};
