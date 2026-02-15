import { Chip, type ChipProps } from '@mui/material';
import type { RequestStatus } from '../../types';

interface StatusChipProps {
  status: RequestStatus;
  size?: ChipProps['size'];
}

const statusConfig: Record<RequestStatus, { label: string; color: ChipProps['color'] }> = {
  PENDING: { label: 'Pending', color: 'warning' },
  APPROVED: { label: 'Approved', color: 'success' },
  REJECTED: { label: 'Rejected', color: 'error' },
};

/**
 * Displays a colored chip representing the status of a data request.
 */
export const StatusChip = ({ status, size = 'small' }: StatusChipProps) => {
  const config = statusConfig[status];
  
  return (
    <Chip
      label={config.label}
      color={config.color}
      size={size}
      className="font-medium"
    />
  );
};
