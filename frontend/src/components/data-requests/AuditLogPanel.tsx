import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
} from '@mui/material';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from '@mui/lab';
import HistoryIcon from '@mui/icons-material/History';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import EditIcon from '@mui/icons-material/Edit';
import { useGetAuditLogsQuery } from '../../store/api';
import { LoadingSpinner, ErrorDisplay, StatusChip } from '../common';
import type { DataRequest, AuditLog } from '../../types';

interface AuditLogPanelProps {
  open: boolean;
  onClose: () => void;
  dataRequest: DataRequest | null;
}

const formatTimestamp = (timestamp: string): string => {
  return new Date(timestamp).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
};

const getActionIcon = (action: string) => {
  switch (action) {
    case 'CREATED':
      return <AddCircleIcon fontSize="small" />;
    case 'STATUS_CHANGED':
      return <EditIcon fontSize="small" />;
    default:
      return <HistoryIcon fontSize="small" />;
  }
};

const getActionColor = (action: string): 'primary' | 'secondary' | 'grey' => {
  switch (action) {
    case 'CREATED':
      return 'primary';
    case 'STATUS_CHANGED':
      return 'secondary';
    default:
      return 'grey';
  }
};

/**
 * Panel displaying the audit trail for a data request.
 * Shows all modifications with timestamps and reasons.
 */
export const AuditLogPanel = ({
  open,
  onClose,
  dataRequest,
}: AuditLogPanelProps) => {
  const {
    data: auditLogs,
    isLoading,
    isError,
    refetch,
  } = useGetAuditLogsQuery(dataRequest?.id ?? '', {
    skip: !dataRequest?.id,
  });

  if (!dataRequest) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box className="flex items-center gap-2">
          <HistoryIcon color="primary" />
          Audit Trail
        </Box>
      </DialogTitle>
      <DialogContent>
        <Box className="p-3 bg-gray-50 rounded-lg mb-4">
          <Typography variant="body2" color="text.secondary">
            Data Request
          </Typography>
          <Typography variant="body1" className="font-medium">
            {dataRequest.signalName} → {dataRequest.legalPurposeTitle}
          </Typography>
        </Box>

        {isLoading && <LoadingSpinner message="Loading audit logs..." />}

        {isError && (
          <ErrorDisplay
            title="Failed to load audit logs"
            message="Unable to fetch the audit trail. Please try again."
            onRetry={refetch}
          />
        )}

        {auditLogs && auditLogs.length > 0 && (
          <Timeline position="right">
            {auditLogs.map((log: AuditLog, index: number) => (
              <TimelineItem key={log.id}>
                <TimelineOppositeContent
                  sx={{ flex: 0.3 }}
                  color="text.secondary"
                >
                  <Typography variant="caption">
                    {formatTimestamp(log.timestamp)}
                  </Typography>
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineDot color={getActionColor(log.action)}>
                    {getActionIcon(log.action)}
                  </TimelineDot>
                  {index < auditLogs.length - 1 && <TimelineConnector />}
                </TimelineSeparator>
                <TimelineContent>
                  <Box className="p-3 bg-white rounded-lg border">
                    <Typography variant="body2" className="font-medium">
                      {log.action === 'CREATED'
                        ? 'Request Created'
                        : 'Status Changed'}
                    </Typography>
                    {log.action === 'STATUS_CHANGED' && (
                      <Box className="flex items-center gap-2 mt-2">
                        {log.oldStatus && <StatusChip status={log.oldStatus} />}
                        <Typography variant="body2">→</Typography>
                        <StatusChip status={log.newStatus} />
                      </Box>
                    )}
                    {log.action === 'CREATED' && (
                      <Box className="mt-2">
                        <StatusChip status={log.newStatus} />
                      </Box>
                    )}
                    {log.reason && (
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        className="mt-2"
                      >
                        <strong>Reason:</strong> {log.reason}
                      </Typography>
                    )}
                  </Box>
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        )}

        {auditLogs && auditLogs.length === 0 && (
          <Typography
            variant="body2"
            color="text.secondary"
            className="text-center py-4"
          >
            No audit entries found
          </Typography>
        )}
      </DialogContent>
      <DialogActions className="p-4">
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};
