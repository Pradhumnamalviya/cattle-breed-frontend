import React from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Paper,
  Chip,
} from '@mui/material';
import {
  Add,
  Search,
  Info,
  Assessment,
  Pets,
  TrendingUp,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Dashboard = ({ user }) => {
  const navigate = useNavigate();

  const dashboardCards = [
    {
      title: 'Register New Animal',
      description: 'Register a new cattle or buffalo with AI breed recognition',
      icon: <Add sx={{ fontSize: 40, color: 'primary.main' }} />,
      action: () => navigate('/register'),
      color: '#e8f5e8',
    },
    {
      title: 'Search & History',
      description: 'Search registered animals and view registration history',
      icon: <Search sx={{ fontSize: 40, color: 'secondary.main' }} />,
      action: () => navigate('/search'),
      color: '#fff3e0',
    },
    {
      title: 'Breed Information',
      description: 'Browse Indian cattle and buffalo breed details',
      icon: <Info sx={{ fontSize: 40, color: 'info.main' }} />,
      action: () => navigate('/breeds'),
      color: '#e3f2fd',
    },
    {
      title: 'Reports',
      description: 'View registration statistics and reports',
      icon: <Assessment sx={{ fontSize: 40, color: 'success.main' }} />,
      action: () => {}, // Placeholder
      color: '#f3e5f5',
    },
  ];

  const stats = [
    { label: 'Animals Registered Today', value: '23', icon: <Pets /> },
    { label: 'Total This Month', value: '456', icon: <TrendingUp /> },
    { label: 'Accuracy Rate', value: '94%', icon: <Assessment /> },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 2 }}>
      {/* Welcome Section */}
      <Paper sx={{ p: 3, mb: 3, bgcolor: 'primary.main', color: 'white' }}>
        <Typography variant="h4" gutterBottom>
          Welcome, {user?.name}!
        </Typography>
        <Typography variant="body1">
          Field Level Worker Dashboard - {user?.region}
        </Typography>
        <Box sx={{ mt: 2 }}>
          <Chip 
            label={`Role: ${user?.role}`} 
            sx={{ bgcolor: 'white', color: 'primary.main' }} 
          />
        </Box>
      </Paper>

      {/* Statistics */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Today's Summary
        </Typography>
        <Grid container spacing={2}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={4} key={index}>
              <Card sx={{ textAlign: 'center', p: 2 }}>
                <Box sx={{ color: 'primary.main', mb: 1 }}>
                  {stat.icon}
                </Box>
                <Typography variant="h4" color="primary">
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {stat.label}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Main Actions */}
      <Typography variant="h6" gutterBottom>
        Quick Actions
      </Typography>
      <Grid container spacing={3}>
        {dashboardCards.map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                cursor: 'pointer',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 3,
                }
              }}
              onClick={card.action}
            >
              <CardContent sx={{ flexGrow: 1, bgcolor: card.color }}>
                <Box sx={{ textAlign: 'center', mb: 2 }}>
                  {card.icon}
                </Box>
                <Typography variant="h6" component="h2" gutterBottom textAlign="center">
                  {card.title}
                </Typography>
                <Typography variant="body2" color="textSecondary" textAlign="center">
                  {card.description}
                </Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
                <Button size="small" variant="outlined">
                  Open
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Recent Activity */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" gutterBottom>
          Recent Activity
        </Typography>
        <Paper sx={{ p: 2 }}>
          <Typography variant="body2" color="textSecondary">
            • Registered Holstein Friesian cow - Tag ID: IND001234567890<br />
            • Validated Gir breed identification - Tag ID: IND002345678901<br />
            • Updated Buffalo breed data - Tag ID: IND003456789012
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
};

export default Dashboard;