import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  List,
  ListItem,
  ListItemText,
  Chip,
  Grid,
  IconButton
} from '@mui/material';

const URLShortenerPage = ({ onCreateShortUrl, shortenedUrls }) => {
  const [formData, setFormData] = useState({
    originalUrl: '',
    validityMinutes: 30,
    customShortCode: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError('');
    if (success) setSuccess('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const newUrl = onCreateShortUrl(
        formData.originalUrl.trim(),
        parseInt(formData.validityMinutes),
        formData.customShortCode.trim()
      );
      
      setSuccess(`Short URL created successfully: ${window.location.origin}/${newUrl.shortCode}`);
      setFormData({ originalUrl: '', validityMinutes: 30, customShortCode: '' });
    } catch (err) {
      setError(err.message);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setSuccess('Copied to clipboard!');
  };

  const openUrl = (url) => {
    window.open(url, '_blank');
  };

  const getActiveUrls = () => {
    const now = new Date();
    return shortenedUrls.filter(url => new Date(url.expiresAt) > now);
  };

  const activeUrls = getActiveUrls();
  const isMaxReached = activeUrls.length >= 5;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        URL Shortener
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Create Short URL
              </Typography>
              
              {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {error}
                </Alert>
              )}
              
              {success && (
                <Alert severity="success" sx={{ mb: 2 }}>
                  {success}
                </Alert>
              )}

              {isMaxReached && (
                <Alert severity="warning" sx={{ mb: 2 }}>
                  Maximum of 5 URLs reached. Please wait for some URLs to expire.
                </Alert>
              )}

              <form onSubmit={handleSubmit}>
                <TextField
                  fullWidth
                  label="Original URL"
                  value={formData.originalUrl}
                  onChange={(e) => handleInputChange('originalUrl', e.target.value)}
                  placeholder="https://example.com"
                  required
                  disabled={isMaxReached}
                  sx={{ mb: 2 }}
                  helperText="Enter a valid HTTP or HTTPS URL"
                />

                <TextField
                  fullWidth
                  label="Validity Period (minutes)"
                  type="number"
                  value={formData.validityMinutes}
                  onChange={(e) => handleInputChange('validityMinutes', e.target.value)}
                  required
                  disabled={isMaxReached}
                  inputProps={{ min: 1, max: 10080 }}
                  sx={{ mb: 2 }}
                  helperText="Default: 30 minutes (Max: 7 days)"
                />

                <TextField
                  fullWidth
                  label="Custom Short Code (Optional)"
                  value={formData.customShortCode}
                  onChange={(e) => handleInputChange('customShortCode', e.target.value)}
                  disabled={isMaxReached}
                  sx={{ mb: 3 }}
                  helperText="Alphanumeric characters only. Leave empty for auto-generation"
                />

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={isMaxReached}
                  size="large"
                >
                  Shorten URL
                </Button>
              </form>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Active Short URLs ({activeUrls.length}/5)
              </Typography>
              
              {activeUrls.length === 0 ? (
                <Typography color="textSecondary">
                  No active short URLs. Create one to get started!
                </Typography>
              ) : (
                <List>
                  {activeUrls.map((url) => {
                    const shortUrl = `${window.location.origin}/${url.shortCode}`;
                    const expiresAt = new Date(url.expiresAt);
                    const timeLeft = Math.round((expiresAt - new Date()) / (1000 * 60));
                    
                    return (
                      <ListItem key={url.id} divider>
                        <ListItemText
                          primary={
                            <Box display="flex" alignItems="center" gap={1}>
                              <Typography variant="body1" noWrap>
                                {shortUrl}
                              </Typography>
                              <Button
                                size="small"
                                onClick={() => copyToClipboard(shortUrl)}
                                variant="outlined"
                                sx={{ minWidth: 'auto', px: 1 }}
                              >
                                Copy
                              </Button>
                              <Button
                                size="small"
                                onClick={() => openUrl(url.originalUrl)}
                                variant="outlined"
                                sx={{ minWidth: 'auto', px: 1 }}
                              >
                                Open
                              </Button>
                            </Box>
                          }
                          secondary={
                            <Box>
                              <Typography variant="body2" color="textSecondary" noWrap>
                                {url.originalUrl}
                              </Typography>
                              <Box display="flex" gap={1} mt={1}>
                                <Chip
                                  label={`${timeLeft} min left`}
                                  size="small"
                                  color={timeLeft < 5 ? 'error' : 'primary'}
                                />
                                <Chip
                                  label={`${url.clickCount} clicks`}
                                  size="small"
                                  variant="outlined"
                                />
                              </Box>
                            </Box>
                          }
                        />
                      </ListItem>
                    );
                  })}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default URLShortenerPage;
