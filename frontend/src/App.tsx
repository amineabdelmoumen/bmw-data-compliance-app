import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  Paper,
  Tabs,
  Tab,
} from '@mui/material';
import { useState } from 'react';
import SecurityIcon from '@mui/icons-material/Security';
import SensorsIcon from '@mui/icons-material/Sensors';
import AssignmentIcon from '@mui/icons-material/Assignment';
import { SignalList } from './components/signals';
import { DataRequestList } from './components/data-requests';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel({ children, value, index }: TabPanelProps) {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box className="py-4">{children}</Box>}
    </div>
  );
}

/**
 * Main application component.
 * Provides a tabbed interface for managing signals and data requests.
 */
function App() {
  const [tabValue, setTabValue] = useState(0);

  return (
    <Box className="min-h-screen bg-gray-100">
      <AppBar position="static" elevation={1}>
        <Toolbar>
          <SecurityIcon className="mr-2" />
          <Typography variant="h6" component="div" className="flex-grow">
            Data Compliance Portal
          </Typography>
          <Typography variant="body2" className="opacity-80">
            EU Data Act Compliance
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" className="py-6">
        <Paper className="mb-4">
          <Tabs
            value={tabValue}
            onChange={(_, newValue) => setTabValue(newValue)}
            variant="fullWidth"
          >
            <Tab
              icon={<SensorsIcon />}
              label="Signal Catalog"
              iconPosition="start"
            />
            <Tab
              icon={<AssignmentIcon />}
              label="Data Requests"
              iconPosition="start"
            />
          </Tabs>
        </Paper>

        <TabPanel value={tabValue} index={0}>
          <SignalList />
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <DataRequestList />
        </TabPanel>

        <Box className="mt-8 text-center">
          <Typography variant="caption" color="text.secondary">
            © 2026 Data Compliance Portal | Ensuring EU Data Act Compliance
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default App;
