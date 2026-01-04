import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box, TextField, Button, Typography } from '@mui/material';
import axios from 'axios';

const VerificationPage = () => {
  const [code, setCode] = useState('');
  const [confirmCode, setConfirmCode] = useState('');
  const [error, setError] = useState('');
  const [username, setUsername] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  
  const { isSignup, from } = location.state || { isSignup: false, from: '/dash-one' };

  // Fetch username from the endpoint when the component mounts
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get('http://localhost:3001/data');
        const userData = response.data;

        // Assuming userData is an array and you want the first user's username
        if (userData.length > 0) {
          setUsername(userData[0].username); // Adjust according to your data structure
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        setError('Error fetching user data.');
      }
    };

    fetchUserData();
  }, []);

  const handleVerification = async () => {
    try {
      const response = await axios.get('http://localhost:3001/data');
      const users = response.data.flatMap(item => item.userpass || []);
      const user = users.find(user => user.username === username);

      if (!user) {
        setError('User not found. Please sign up first.');
        return;
      }

      if (code.length !== 4 || !/^\d{4}$/.test(code)) {
        setError('Please enter a valid 4-digit numeric code');
        return;
      }
      if (isSignup && code !== confirmCode) {
        setError('Codes do not match');
        return;
      }

      // Store the verification code during signup or login
      const newUser = {
        username: username,
        verificationCode: code,
      };

      // Save the new user to the database
      if (isSignup) {
        await axios.post('http://localhost:3002/users', newUser);
        alert('Verification successful! Please proceed to your account details.');
        navigate('/dash-one');
      } else {
        // Check if the verification code matches for login
        if (user.verificationCode === code) {
          alert('Verification successful! Welcome back!');
          navigate(from);
        } else {
          setError('Invalid code. Please try again.');
        }
      }
    } catch (error) {
      console.error('Error verifying code:', error);
      setError('Error verifying code. Please try again later.');
    }
  };

  const handleCodeChange = (e) => {
    const value = e.target.value;
    if (/^\d*$/.test(value) && value.length <= 4) {
      setCode(value);
      setError('');
    } else {
      setError('Only numbers are allowed');
    }
  };

  const handleConfirmCodeChange = (e) => {
    const value = e.target.value;
    if (isSignup && /^\d*$/.test(value) && value.length <= 4) {
      setConfirmCode(value);
      setError('');
    } else if (!isSignup) {
      setError('Confirmation code is not required for login');
    } else {
      setError('Only numbers are allowed');
    }
  };

  return (
    <Box 
      sx={{
        maxWidth: '400px',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 4px 5px rgba(0,0,0,0.1)',
        backgroundColor: 'white',
        margin: 'auto',
        mt: 5,
      }}
    >
      <Typography variant="h6" component="div" textAlign={'center'}>
        {isSignup ? 'Set Your 4-Digit Code' : 'Verification'}
      </Typography>

      <TextField
        fullWidth
        label="Username"
        value={username}
        margin="normal"
        disabled
      />

      <TextField
        fullWidth
        type="password"
        label="Enter 4-Digit Code"
        value={code}
        onChange={handleCodeChange}
        margin="normal"
        error={Boolean(error)}
        helperText={error}
        inputProps={{ maxLength: 4 }}
      />
      
      {isSignup && (
        <TextField
          fullWidth
          type="password"
          label="Confirm Code"
          value={confirmCode}
          onChange={handleConfirmCodeChange}
          margin="normal"
          error={Boolean(error)}
          helperText={error}
          inputProps={{ maxLength: 4 }}
        />
      )}
      
      {isSignup ? (
        <Button 
          variant="contained" 
          color="primary" 
          fullWidth 
          onClick={handleVerification}
          sx={{ mt: 2 }}
        >
          Confirm
        </Button>
      ) : (
        <Button 
          variant="outlined" 
          color="secondary" 
          fullWidth 
          onClick={handleVerification}
          sx={{ mt: 2 }}
        >
          Check
        </Button>
      )}
    </Box>
  );
};

export default VerificationPage;
