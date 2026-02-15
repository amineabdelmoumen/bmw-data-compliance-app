import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Typography,
  Alert,
  CircularProgress,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import {
  useGetSignalsQuery,
  useGetLegalPurposesQuery,
  useCreateDataRequestMutation,
} from '../../store/api';

interface CreateDataRequestDialogProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Dialog for creating a new data request by selecting a signal and legal purpose.
 */
export const CreateDataRequestDialog = ({
  open,
  onClose,
}: CreateDataRequestDialogProps) => {
  const [signalId, setSignalId] = useState('');
  const [legalPurposeId, setLegalPurposeId] = useState('');
  const [error, setError] = useState<string | null>(null);

  const { data: signals, isLoading: signalsLoading } = useGetSignalsQuery();
  const { data: legalPurposes, isLoading: purposesLoading } = useGetLegalPurposesQuery();
  const [createDataRequest, { isLoading: isCreating }] = useCreateDataRequestMutation();

  const isLoading = signalsLoading || purposesLoading;

  const handleSubmit = async () => {
    if (!signalId || !legalPurposeId) {
      setError('Please select both a signal and a legal purpose');
      return;
    }

    try {
      await createDataRequest({ signalId, legalPurposeId }).unwrap();
      handleClose();
    } catch {
      setError('Failed to create data request. Please try again.');
    }
  };

  const handleClose = () => {
    setSignalId('');
    setLegalPurposeId('');
    setError(null);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box className="flex items-center gap-2">
          <AddIcon color="primary" />
          Create Data Request
        </Box>
      </DialogTitle>
      <DialogContent>
        <Typography variant="body2" color="text.secondary" className="mb-4">
          Select a signal and the legal purpose for accessing this data.
        </Typography>

        {error && (
          <Alert severity="error" className="mb-4" onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        <Box className="flex flex-col gap-4 mt-4">
          <FormControl fullWidth disabled={isLoading}>
            <InputLabel>Signal</InputLabel>
            <Select
              value={signalId}
              label="Signal"
              onChange={(e) => setSignalId(e.target.value)}
            >
              {signals?.map((signal) => (
                <MenuItem key={signal.id} value={signal.id}>
                  <Box>
                    <Typography variant="body2" className="font-medium">
                      {signal.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {signal.category} - {signal.description}
                    </Typography>
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth disabled={isLoading}>
            <InputLabel>Legal Purpose</InputLabel>
            <Select
              value={legalPurposeId}
              label="Legal Purpose"
              onChange={(e) => setLegalPurposeId(e.target.value)}
            >
              {legalPurposes?.map((purpose) => (
                <MenuItem key={purpose.id} value={purpose.id}>
                  <Box>
                    <Typography variant="body2" className="font-medium">
                      {purpose.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {purpose.regulation} - {purpose.description}
                    </Typography>
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </DialogContent>
      <DialogActions className="p-4">
        <Button onClick={handleClose} disabled={isCreating}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={isLoading || isCreating || !signalId || !legalPurposeId}
          startIcon={isCreating ? <CircularProgress size={16} /> : <AddIcon />}
        >
          {isCreating ? 'Creating...' : 'Create Request'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
