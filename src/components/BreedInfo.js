import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Box,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
  InputAdornment,
} from '@mui/material';
import { ExpandMore, Search, Pets } from '@mui/icons-material';

const BreedInfo = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const cattleBreeds = [
    {
      name: 'Gir',
      type: 'Cattle',
      origin: 'Gujarat',
      characteristics: 'Hardy, heat tolerant, good milk producer',
      image: '/api/placeholder/300/200',
      milkYield: '1,800-2,500 kg/lactation',
      bodyWeight: 'Male: 450-550 kg, Female: 300-400 kg',
      specialFeatures: 'Distinctive lyre-shaped horns, pendulous ears'
    },
    {
      name: 'Holstein Friesian',
      type: 'Cattle',
      origin: 'Netherlands (Crossbred)',
      characteristics: 'High milk production, black and white patches',
      image: '/api/placeholder/300/200',
      milkYield: '6,000-8,000 kg/lactation',
      bodyWeight: 'Male: 800-1000 kg, Female: 550-650 kg',
      specialFeatures: 'Highest milk producing breed, good feed conversion'
    },
    {
      name: 'Jersey',
      type: 'Cattle',
      origin: 'Jersey Island (Crossbred)',
      characteristics: 'Small size, high butterfat content in milk',
      image: '/api/placeholder/300/200',
      milkYield: '3,500-4,500 kg/lactation',
      bodyWeight: 'Male: 540-820 kg, Female: 350-450 kg',
      specialFeatures: 'High butterfat (4.5-5%), efficient feed converter'
    },
    {
      name: 'Red Sindhi',
      type: 'Cattle',
      origin: 'Sindh Province',
      characteristics: 'Heat tolerant, good milk producer, red color',
      image: '/api/placeholder/300/200',
      milkYield: '1,500-2,500 kg/lactation',
      bodyWeight: 'Male: 400-500 kg, Female: 300-400 kg',
      specialFeatures: 'Disease resistant, adapts well to hot climate'
    },
    {
      name: 'Sahiwal',
      type: 'Cattle',
      origin: 'Punjab/Pakistan',
      characteristics: 'Good milk producer, heat tolerant, reddish-brown',
      image: '/api/placeholder/300/200',
      milkYield: '2,000-3,000 kg/lactation',
      bodyWeight: 'Male: 450-650 kg, Female: 300-500 kg',
      specialFeatures: 'Best indigenous milch breed, tick resistant'
    },
  ];

  const buffaloBreeds = [
    {
      name: 'Murrah',
      type: 'Buffalo',
      origin: 'Haryana',
      characteristics: 'High milk production, black color, curved horns',
      image: '/api/placeholder/300/200',
      milkYield: '2,000-3,000 kg/lactation',
      bodyWeight: 'Male: 550-800 kg, Female: 450-650 kg',
      specialFeatures: 'Highest milk producing buffalo breed in India'
    },
    {
      name: 'Mehsana',
      type: 'Buffalo',
      origin: 'Gujarat',
      characteristics: 'Good milk producer, greyish-black color',
      image: '/api/placeholder/300/200',
      milkYield: '1,800-2,200 kg/lactation',
      bodyWeight: 'Male: 500-700 kg, Female: 400-500 kg',
      specialFeatures: 'Hardy, good draught capacity'
    },
    {
      name: 'Jaffarabadi',
      type: 'Buffalo',
      origin: 'Gujarat',
      characteristics: 'Large size, black color, curved horns',
      image: '/api/placeholder/300/200',
      milkYield: '1,500-2,000 kg/lactation',
      bodyWeight: 'Male: 700-800 kg, Female: 500-600 kg',
      specialFeatures: 'Largest buffalo breed in India, good draught'
    },
    {
      name: 'Surti',
      type: 'Buffalo',
      origin: 'Gujarat',
      characteristics: 'Medium size, greyish color, good milk quality',
      image: '/api/placeholder/300/200',
      milkYield: '1,200-1,800 kg/lactation',
      bodyWeight: 'Male: 450-550 kg, Female: 350-450 kg',
      specialFeatures: 'High butterfat content, disease resistant'
    },
  ];

  const allBreeds = [...cattleBreeds, ...buffaloBreeds];

  const filteredBreeds = allBreeds.filter(breed =>
    breed.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    breed.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    breed.origin.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container maxWidth="lg" sx={{ py: 2 }}>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" gutterBottom textAlign="center">
          🐄 Indian Cattle & Buffalo Breeds
        </Typography>
        <Typography variant="body1" textAlign="center" color="textSecondary">
          Reference guide for breed identification and characteristics
        </Typography>
        
        <Box sx={{ mt: 3, mb: 2 }}>
          <TextField
            fullWidth
            label="Search breeds..."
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
        </Box>
      </Paper>

      <Typography variant="h5" gutterBottom>
        Breed Database ({filteredBreeds.length} breeds)
      </Typography>

      <Grid container spacing={3}>
        {filteredBreeds.map((breed, index) => (
          <Grid item xs={12} md={6} lg={4} key={index}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia
                component="div"
                sx={{
                  height: 200,
                  bgcolor: 'grey.200',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Pets sx={{ fontSize: 60, color: 'grey.400' }} />
                <Typography variant="caption" sx={{ ml: 1, color: 'grey.600' }}>
                  {breed.name} Image
                </Typography>
              </CardMedia>
              
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Typography variant="h6" component="h2">
                    {breed.name}
                  </Typography>
                  <Chip 
                    label={breed.type} 
                    color={breed.type === 'Cattle' ? 'primary' : 'secondary'}
                    size="small"
                  />
                </Box>
                
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  <strong>Origin:</strong> {breed.origin}
                </Typography>
                
                <Typography variant="body2" sx={{ mb: 2 }}>
                  {breed.characteristics}
                </Typography>

                <Accordion>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant="body2" fontWeight="bold">
                      Detailed Information
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Box>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        <strong>Milk Yield:</strong> {breed.milkYield}
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        <strong>Body Weight:</strong> {breed.bodyWeight}
                      </Typography>
                      <Typography variant="body2">
                        <strong>Special Features:</strong> {breed.specialFeatures}
                      </Typography>
                    </Box>
                  </AccordionDetails>
                </Accordion>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredBreeds.length === 0 && (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" color="textSecondary">
            No breeds found matching your search criteria
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Try searching with different keywords
          </Typography>
        </Paper>
      )}
    </Container>
  );
};

export default BreedInfo;