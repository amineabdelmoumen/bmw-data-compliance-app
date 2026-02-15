import {
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Chip,
  Box,
} from '@mui/material';
import SensorsIcon from '@mui/icons-material/Sensors';
import { useGetSignalsQuery } from '../../store/api';
import { LoadingSpinner, ErrorDisplay } from '../common';

/**
 * Displays the catalog of available vehicle signals.
 */
export const SignalList = () => {
  const { data: signals, isLoading, isError, refetch } = useGetSignalsQuery();

  if (isLoading) {
    return <LoadingSpinner message="Loading signals..." />;
  }

  if (isError) {
    return (
      <ErrorDisplay
        title="Failed to load signals"
        message="Unable to fetch the signal catalog. Please try again."
        onRetry={refetch}
      />
    );
  }

  return (
    <Card>
      <CardContent>
        <Box className="flex items-center gap-2 mb-4">
          <SensorsIcon color="primary" />
          <Typography variant="h6">Signal Catalog</Typography>
        </Box>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell className="font-semibold">Name</TableCell>
                <TableCell className="font-semibold">Category</TableCell>
                <TableCell className="font-semibold">Description</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {signals?.map((signal) => (
                <TableRow key={signal.id} hover>
                  <TableCell>
                    <Typography variant="body2" className="font-medium">
                      {signal.name}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={signal.category}
                      size="small"
                      variant="outlined"
                      color="primary"
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {signal.description}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        {signals?.length === 0 && (
          <Typography
            variant="body2"
            color="text.secondary"
            className="text-center py-4"
          >
            No signals available
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};
