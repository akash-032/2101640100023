import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Box, Typography, Alert, CircularProgress } from '@mui/material';

const RedirectHandler = ({ onRedirect }) => {
  const { shortCode } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (shortCode) {
      const result = onRedirect(shortCode);
      
      if (result.error) {
        setError(result.error);
        setLoading(false);
      } else if (result.originalUrl) {
        // Redirect to original URL
        window.location.href = result.originalUrl;
      }
    }
  }, [shortCode, onRedirect]);

  if (loading && !error) {
    return (
      <Box display="flex" flexDirection="column" alignItems="center" mt={4}>
        <CircularProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Redirecting...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box mt={4}>
        <Alert severity="error">
          <Typography variant="h6">
            {error}
          </Typography>
        </Alert>
      </Box>
    );
  }

  return null;
};

export default RedirectHandler;
