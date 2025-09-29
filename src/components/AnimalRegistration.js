import React, { useState, useRef } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Grid,
  Card,
  CardMedia,
  Alert,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
} from '@mui/material';
import {
  PhotoCamera,
  CloudUpload,
  CheckCircle,
  Pets,
} from '@mui/icons-material';
import Webcam from 'react-webcam';

const AnimalRegistration = ({ user }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    tagId: '',
    ownerName: '',
    ownerPhone: '',
    animalType: '',
    sex: '',
    age: '',
    breed: '',
    location: '',
  });
  const [image, setImage] = useState(null);
  const [breedPrediction, setBreedPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const webcamRef = useRef(null);
  const fileInputRef = useRef(null);

  const steps = ['Animal Details', 'Image Capture', 'Breed Recognition', 'Review & Submit'];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const captureImage = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setImage(imageSrc);
    setShowCamera(false);
    handleBreedRecognition(imageSrc);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target.result);
        handleBreedRecognition(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBreedRecognition = async (imageData) => {
    setLoading(true);
    try {
      // Mock AI prediction - replace with actual API call
      setTimeout(() => {
        const mockPredictions = [
          { breed: 'Gir', confidence: 0.87 },
          { breed: 'Holstein Friesian', confidence: 0.82 },
          { breed: 'Jersey', confidence: 0.76 },
        ];
        setBreedPrediction(mockPredictions);
        setFormData({ ...formData, breed: mockPredictions[0].breed });
        setLoading(false);
        setActiveStep(2);
      }, 2000);
    } catch (error) {
      console.error('Breed recognition failed:', error);
      setLoading(false);
    }
  };

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Mock submission - replace with actual API call
      setTimeout(() => {
        setLoading(false);
        setActiveStep(3);
        alert('Animal registered successfully!');
      }, 1500);
    } catch (error) {
      console.error('Submission failed:', error);
      setLoading(false);
    }
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Animal Tag ID"
                name="tagId"
                value={formData.tagId}
                onChange={handleInputChange}
                required
                placeholder="IND001234567890"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel>Animal Type</InputLabel>
                <Select
                  name="animalType"
                  value={formData.animalType}
                  onChange={handleInputChange}
                >
                  <MenuItem value="cattle">Cattle</MenuItem>
                  <MenuItem value="buffalo">Buffalo</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Owner Name"
                name="ownerName"
                value={formData.ownerName}
                onChange={handleInputChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Owner Phone"
                name="ownerPhone"
                value={formData.ownerPhone}
                onChange={handleInputChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel>Gender</InputLabel>
                <Select
                  name="sex"
                  value={formData.sex}
                  onChange={handleInputChange}
                >
                  <MenuItem value="male">Male</MenuItem>
                  <MenuItem value="female">Female</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Age (months)"
                name="age"
                type="number"
                value={formData.age}
                onChange={handleInputChange}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                required
              />
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Capture Animal Image
            </Typography>
            
            {!image && (
              <Box sx={{ mb: 3 }}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<PhotoCamera />}
                      onClick={() => setShowCamera(true)}
                      sx={{ py: 2 }}
                    >
                      Use Camera
                    </Button>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<CloudUpload />}
                      onClick={() => fileInputRef.current?.click()}
                      sx={{ py: 2 }}
                    >
                      Upload Image
                    </Button>
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                    />
                  </Grid>
                </Grid>
              </Box>
            )}

            {showCamera && (
              <Box sx={{ mb: 2 }}>
                <Webcam
                  audio={false}
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  width="100%"
                  style={{ maxWidth: '400px' }}
                />
                <Box sx={{ mt: 2 }}>
                  <Button
                    variant="contained"
                    onClick={captureImage}
                    sx={{ mr: 2 }}
                  >
                    Capture
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={() => setShowCamera(false)}
                  >
                    Cancel
                  </Button>
                </Box>
              </Box>
            )}

            {image && (
              <Card sx={{ maxWidth: 400, mx: 'auto' }}>
                <CardMedia
                  component="img"
                  height="300"
                  image={image}
                  alt="Captured animal"
                />
              </Card>
            )}
          </Box>
        );

      case 2:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              AI Breed Recognition Results
            </Typography>
            
            {loading ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <CircularProgress />
                <Typography variant="body1" sx={{ mt: 2 }}>
                  Analyzing image for breed recognition...
                </Typography>
              </Box>
            ) : breedPrediction ? (
              <Box>
                <Alert severity="success" sx={{ mb: 2 }}>
                  <CheckCircle sx={{ mr: 1 }} />
                  Breed recognition completed successfully!
                </Alert>
                
                <Typography variant="subtitle1" gutterBottom>
                  Predicted Breeds (ranked by confidence):
                </Typography>
                
                {breedPrediction.map((pred, index) => (
                  <Chip
                    key={index}
                    label={`${pred.breed} (${(pred.confidence * 100).toFixed(1)}%)`}
                    color={index === 0 ? 'primary' : 'default'}
                    sx={{ mr: 1, mb: 1 }}
                    icon={<Pets />}
                  />
                ))}
                
                <Box sx={{ mt: 3 }}>
                  <TextField
                    fullWidth
                    label="Confirmed Breed"
                    name="breed"
                    value={formData.breed}
                    onChange={handleInputChange}
                    helperText="You can modify the AI suggestion if needed"
                  />
                </Box>
              </Box>
            ) : null}
          </Box>
        );

      case 3:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Review Registration Details
            </Typography>
            
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="textSecondary">Tag ID:</Typography>
                <Typography variant="body1">{formData.tagId}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="textSecondary">Animal Type:</Typography>
                <Typography variant="body1">{formData.animalType}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="textSecondary">Owner:</Typography>
                <Typography variant="body1">{formData.ownerName}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="textSecondary">Breed:</Typography>
                <Typography variant="body1">{formData.breed}</Typography>
              </Grid>
            </Grid>
            
            {image && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Animal Image:
                </Typography>
                <Card sx={{ maxWidth: 300 }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={image}
                    alt="Animal"
                  />
                </Card>
              </Box>
            )}
          </Box>
        );

      default:
        return 'Unknown step';
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 2 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom textAlign="center">
          Animal Registration
        </Typography>
        
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Box sx={{ mb: 3 }}>
          {renderStepContent(activeStep)}
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Button
            onClick={handleBack}
            disabled={activeStep === 0}
          >
            Back
          </Button>
          
          <Box>
            {activeStep === steps.length - 1 ? (
              <Button
                variant="contained"
                onClick={handleSubmit}
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} /> : null}
              >
                {loading ? 'Submitting...' : 'Submit Registration'}
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={handleNext}
                disabled={
                  (activeStep === 0 && (!formData.tagId || !formData.animalType)) ||
                  (activeStep === 1 && !image) ||
                  loading
                }
              >
                Next
              </Button>
            )}
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default AnimalRegistration;