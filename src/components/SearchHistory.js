
import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { Search, Visibility, Download } from '@mui/icons-material';

const SearchHistory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Mock data - replace with actual API calls
  const registrationHistory = [
    {
      id: 1,
      tagId: 'IND001234567890',
      animalType: 'Cattle',
      breed: 'Gir',
      ownerName: 'Ramesh Patel',
      location: 'Ahmedabad, Gujarat',
      registrationDate: '2025-09-15',
      flwName: 'Raj Kumar',
      confidence: '87%',
      status: 'Verified'
    },
    {
      id: 2,
      tagId: 'IND002345678901',
      animalType: 'Buffalo',
      breed: 'Murrah',
      ownerName: 'Sunita Sharma',
      location: 'Karnal, Haryana',
      registrationDate: '2025-09-14',
      flwName: 'Raj Kumar',
      confidence: '92%',
      status: 'Verified'
    },
    {
      id: 3,
      tagId: 'IND003456789012',
      animalType: 'Cattle',
      breed: 'Holstein Friesian',
      ownerName: 'Mukesh Singh',
      location: 'Pune, Maharashtra',
      registrationDate: '2025-09-14',
      flwName: 'Raj Kumar',
      confidence: '78%',
      status: 'Pending Review'
    },
    {
      id: 4,
      tagId: 'IND004567890123',
      animalType: 'Buffalo',
      breed: 'Mehsana',
      ownerName: 'Priya Joshi',
      location: 'Mehsana, Gujarat',
      registrationDate: '2025-09-13',
      flwName: 'Raj Kumar',
      confidence: '85%',
      status: 'Verified'
    },
    {
      id: 5,
      tagId: 'IND005678901234',
      animalType: 'Cattle',
      breed: 'Jersey',
      ownerName: 'Anil Verma',
      location: 'Indore, Madhya Pradesh',
      registrationDate: '2025-09-13',
      flwName: 'Raj Kumar',
      confidence: '90%',
      status: 'Verified'
    },
  ];

  const filteredRecords = registrationHistory.filter(record =>
    record.tagId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.breed.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Verified':
        return 'success';
      case 'Pending Review':
        return 'warning';
      case 'Rejected':
        return 'error';
      default:
        return 'default';
    }
  };

  const handleView = (record) => {
    // Implement view details functionality
    alert(`Viewing details for ${record.tagId}`);
  };

  const handleExport = () => {
    // Implement export functionality
    alert('Exporting registration data...');
  };

  return (
    <Container maxWidth="lg" sx={{ py: 2 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Search & Registration History
        </Typography>
        <Typography variant="body1" color="textSecondary" gutterBottom>
          Search and view animal registration records
        </Typography>

        {/* Search Controls */}
        <Box sx={{ mb: 3 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={8}>
              <TextField
                fullWidth
                label="Search by Tag ID, Breed, Owner, or Location"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Download />}
                onClick={handleExport}
              >
                Export Data
              </Button>
            </Grid>
          </Grid>
        </Box>

        {/* Summary Statistics */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" color="primary">
                  {registrationHistory.length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Total Registrations
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" color="success.main">
                  {registrationHistory.filter(r => r.status === 'Verified').length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Verified
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" color="warning.main">
                  {registrationHistory.filter(r => r.status === 'Pending Review').length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Pending Review
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" color="info.main">
                  88%
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Avg. Confidence
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Results Table */}
        <TableContainer component={Paper} variant="outlined">
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: 'grey.50' }}>
                <TableCell><strong>Tag ID</strong></TableCell>
                <TableCell><strong>Type</strong></TableCell>
                <TableCell><strong>Breed</strong></TableCell>
                <TableCell><strong>Owner</strong></TableCell>
                <TableCell><strong>Location</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>
                <TableCell><strong>Confidence</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredRecords.map((record) => (
                <TableRow key={record.id} hover>
                  <TableCell>
                    <Typography variant="body2" fontFamily="monospace">
                      {record.tagId}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={record.animalType}
                      size="small"
                      color={record.animalType === 'Cattle' ? 'primary' : 'secondary'}
                    />
                  </TableCell>
                  <TableCell>
                    <strong>{record.breed}</strong>
                  </TableCell>
                  <TableCell>{record.ownerName}</TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {record.location}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {new Date(record.registrationDate).toLocaleDateString('en-IN')}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={record.confidence}
                      size="small"
                      color={parseInt(record.confidence) >= 85 ? 'success' : 'warning'}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={record.status}
                      size="small"
                      color={getStatusColor(record.status)}
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton
                      size="small"
                      onClick={() => handleView(record)}
                      title="View Details"
                    >
                      <Visibility />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {filteredRecords.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="h6" color="textSecondary">
              No records found
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Try adjusting your search criteria
            </Typography>
          </Box>
        )}

        {filteredRecords.length > 0 && (
          <Box sx={{ mt: 2, textAlign: 'right' }}>
            <Typography variant="body2" color="textSecondary">
              Showing {filteredRecords.length} of {registrationHistory.length} records
            </Typography>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default SearchHistory;