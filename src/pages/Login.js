// src/pages/Login.js
import { useState } from 'react';
import {
  Box, Paper, Typography, TextField, Button, InputAdornment, Link, Container
} from '@mui/material';
import { Email as EmailIcon, Lock as LockIcon, LockOpen as LockOpenIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export default function Login({ setIsLoggedIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      setIsLoggedIn(true);
      navigate('/');
    }
  };

  return (
    <Container component="main" maxWidth="lg">
      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'right',
          backgroundImage: `url('https://images.unsplash.com/photo-1512678080530-7760d81faba6?w=1920')`,
          backgroundSize: 'cover',
          backgroundPosition: 'right',
        }}
      >
        <Box sx={{ position:'absolute', inset: 0, backdropFilter: 'blur(5px)', backgroundColor: 'rgba(46, 182, 150, 0.8)' }} />

        <Paper elevation={10} sx={{ position: 'relative', width: 320, p: 5, borderRadius: 7, textAlign: 'center' }}>
          <LockOpenIcon sx={{ fontSize: 50, color: '#1976d2', mb: 2 }} />
          <Typography variant="h4" fontWeight="bold" color="#1976d2" gutterBottom>
            Sign in to Admin
          </Typography>

          <Box component="form" onSubmit={handleLogin} sx={{ mt: 3 }}>
            <TextField
              fullWidth label="Enter your email" variant="outlined" margin='normal'
              value={email} onChange={(e) => setEmail(e.target.value)}
              InputProps={{ startAdornment: <InputAdornment position="start"><EmailIcon /></InputAdornment> }}
            />
            <TextField
              fullWidth label="Enter your password" type="password" variant="outlined" margin="normal"
              value={password} onChange={(e) => setPassword(e.target.value)}
              InputProps={{ startAdornment: <InputAdornment position="start"><LockIcon /></InputAdornment> }}
            />

            <Button type="submit" fullWidth variant="contained" size="large"
              sx={{ mt: 4, mb: 2, py: 1.5, borderRadius: 2, fontSize: '1.1rem' }}>
              Sign In
            </Button>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Link href="#" underline="hover" color="#1976d2">Forgot password?</Link>
              <Link href="#" underline="hover" color="#1976d2">Create an account</Link>
            </Box>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
              Connect to patients & overview
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}