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
  TextField,
  Box,
  Typography,
  Alert,
  CircularProgress,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import { useUpdateDataRequestMutation } from '../../store/api';
import type { DataRequest, RequestStatus } from '../../types';
import { StatusChip } from '../common';

interface EditStatusDialogProps {
  open: boolean;
  onClose: () => void;
  dataRequest: DataRequest | null;
}

const statusOptions: RequestStatus[] = ['PENDING', 'APPROVED', 'REJECTED'];

/**
 * Dialog for editing the status of a data request with reason tracking.
 */
export const EditStatusDialog = ({
  open,
  onClose,
  dataRequest,
}: EditStatusDialogProps) => {
  const [status, setStatus] = useState<RequestStatus | ''>('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState<string | null>(null);

  const [updateDataRequest, { isLoading }] = useUpdateDataRequestMutation();

  const handleOpen = () => {
    if (dataRequest) {
      setStatus(dataRequest.status);
      setReason('');
      setError(null);
    }
  };

  const handleSubmit = async () => {
    if (!dataRequest || !status) return;

    try {
      await updateDataRequest({
        id: dataRequest.id,
        payload: { status, reason: reason || undefined },
      }).unwrap();
      handleClose();
    } catch {
      setError('Failed to update status. Please try again.');
    }
  };

  const handleClose = () => {
    setStatus('');
    setReason('');
    setError(null);
    onClose();
  };

  if (!dataRequest) return null;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      TransitionProps={{ onEntered: handleOpen }}
    >
      <DialogTitle>
        <Box className="flex items-center gap-2">
          <EditIcon color="primary" />
          Update Request Status
        </Box>
      </DialogTitle>
      <DialogContent>
        <Box className="space-y-4 mt-2">
          <Box className="p-3 bg-gray-50 rounded-lg">
            <Typography variant="body2" color="text.secondary">
              Signal
            </Typography>
            <Typography variant="body1" className="font-medium">
              {dataRequest.signalName}
            </Typography>
            <Typography variant="body2" color="text.secondary" className="mt-2">
              Legal Purpose
            </Typography>
            <Typography variant="body1" className="font-medium">
              {dataRequest.legalPurposeTitle}
            </Typography>
            <Typography variant="body2" color="text.secondary" className="mt-2">
              Current Status
            </Typography>
            <Box className="mt-1">
              <StatusChip status={dataRequest.status} />
            </Box>
          </Box>

          {error && (
            <Alert severity="error" onClose={() => setError(null)}>
              {error}
            </Alert>
          )}

          <FormControl fullWidth>
            <InputLabel>New Status</InputLabel>
            <Select
              value={status}
              label="New Status"
              onChange={(e) => setStatus(e.target.value as RequestStatus)}
            >
              {statusOptions.map((opt) => (
                <MenuItem key={opt} value={opt}>
                  <StatusChip status={opt} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            multiline
            rows={3}
            label="Reason for change (optional)"
            placeholder="Provide justification for this status change..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            helperText="This will be recorded in the audit log for compliance tracking."
          />
        </Box>
      </DialogContent>
      <DialogActions className="p-4">
        <Button onClick={handleClose} disabled={isLoading}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={isLoading || !status || status === dataRequest.status}
          startIcon={isLoading ? <CircularProgress size={16} /> : <EditIcon />}
        >
          {isLoading ? 'Updating...' : 'Update Status'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
