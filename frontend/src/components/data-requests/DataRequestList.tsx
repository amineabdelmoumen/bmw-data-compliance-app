import { useState } from 'react';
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
  Box,
  IconButton,
  Tooltip,
  Button,
} from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';
import EditIcon from '@mui/icons-material/Edit';
import HistoryIcon from '@mui/icons-material/History';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import {
  useGetDataRequestsQuery,
  useDeleteDataRequestMutation,
} from '../../store/api';
import { LoadingSpinner, ErrorDisplay, StatusChip } from '../common';
import { CreateDataRequestDialog } from './CreateDataRequestDialog';
import { EditStatusDialog } from './EditStatusDialog';
import { AuditLogPanel } from './AuditLogPanel';
import type { DataRequest } from '../../types';

const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Main component for displaying and managing data requests.
 * Provides CRUD operations and access to audit logs.
 */
export const DataRequestList = () => {
  const { data: dataRequests, isLoading, isError, refetch } = useGetDataRequestsQuery();
  const [deleteDataRequest] = useDeleteDataRequestMutation();

  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [auditPanelOpen, setAuditPanelOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<DataRequest | null>(null);

  const handleEditClick = (request: DataRequest) => {
    setSelectedRequest(request);
    setEditDialogOpen(true);
  };

  const handleAuditClick = (request: DataRequest) => {
    setSelectedRequest(request);
    setAuditPanelOpen(true);
  };

  const handleDeleteClick = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this data request?')) {
      try {
        await deleteDataRequest(id).unwrap();
      } catch {
        alert('Failed to delete data request');
      }
    }
  };

  if (isLoading) {
    return <LoadingSpinner message="Loading data requests..." />;
  }

  if (isError) {
    return (
      <ErrorDisplay
        title="Failed to load data requests"
        message="Unable to fetch data requests. Please try again."
        onRetry={refetch}
      />
    );
  }

  return (
    <>
      <Card>
        <CardContent>
          <Box className="flex items-center justify-between mb-4">
            <Box className="flex items-center gap-2">
              <AssignmentIcon color="primary" />
              <Typography variant="h6">Data Requests</Typography>
            </Box>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setCreateDialogOpen(true)}
            >
              New Request
            </Button>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell className="font-semibold">Signal</TableCell>
                  <TableCell className="font-semibold">Legal Purpose</TableCell>
                  <TableCell className="font-semibold">Status</TableCell>
                  <TableCell className="font-semibold">Created</TableCell>
                  <TableCell className="font-semibold">Updated</TableCell>
                  <TableCell className="font-semibold" align="right">
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {dataRequests?.map((request) => (
                  <TableRow key={request.id} hover>
                    <TableCell>
                      <Typography variant="body2" className="font-medium">
                        {request.signalName}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {request.legalPurposeTitle}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <StatusChip status={request.status} />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {formatDate(request.createdAt)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {formatDate(request.updatedAt)}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Tooltip title="Edit Status">
                        <IconButton
                          size="small"
                          onClick={() => handleEditClick(request)}
                          color="primary"
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="View Audit Log">
                        <IconButton
                          size="small"
                          onClick={() => handleAuditClick(request)}
                          color="secondary"
                        >
                          <HistoryIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton
                          size="small"
                          onClick={() => handleDeleteClick(request.id)}
                          color="error"
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {dataRequests?.length === 0 && (
            <Typography
              variant="body2"
              color="text.secondary"
              className="text-center py-8"
            >
              No data requests yet. Click "New Request" to create one.
            </Typography>
          )}
        </CardContent>
      </Card>

      <CreateDataRequestDialog
        open={createDialogOpen}
        onClose={() => setCreateDialogOpen(false)}
      />

      <EditStatusDialog
        open={editDialogOpen}
        onClose={() => {
          setEditDialogOpen(false);
          setSelectedRequest(null);
        }}
        dataRequest={selectedRequest}
      />

      <AuditLogPanel
        open={auditPanelOpen}
        onClose={() => {
          setAuditPanelOpen(false);
          setSelectedRequest(null);
        }}
        dataRequest={selectedRequest}
      />
    </>
  );
};
