import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, AppBar, Toolbar, Typography, Container, Box, Button } from '@mui/material';
import { v4 as uuidv4 } from 'uuid';
import URLShortenerPage from './components/URLShortenerPage';
import StatisticsPage from './components/StatisticsPage';
import RedirectHandler from './components/RedirectHandler';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

// Mock locations for statistics
const mockLocations = [
  "New York, USA", "San Francisco, USA", "London, UK", "Tokyo, Japan", 
  "Sydney, Australia", "Berlin, Germany", "Mumbai, India", "Toronto, Canada"
];

function App() {
  const [shortenedUrls, setShortenedUrls] = useState([]);

  const generateShortCode = () => {
    return Math.random().toString(36).substring(2, 8);
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return string.startsWith('http://') || string.startsWith('https://');
    } catch (_) {
      return false;
    }
  };

  const createShortUrl = (originalUrl, validityMinutes = 30, customShortCode = '') => {
    // Validation
    if (!isValidUrl(originalUrl)) {
      throw new Error('Invalid URL format. Please enter a valid HTTP/HTTPS URL.');
    }

    if (validityMinutes <= 0 || !Number.isInteger(validityMinutes)) {
      throw new Error('Validity period must be a positive integer (minutes).');
    }

    if (shortenedUrls.length >= 5) {
      throw new Error('Maximum 5 URLs can be shortened concurrently.');
    }

    let shortCode = customShortCode;
    if (!shortCode) {
      do {
        shortCode = generateShortCode();
      } while (shortenedUrls.some(url => url.shortCode === shortCode));
    } else {
      // Validate custom shortcode
      if (!/^[a-zA-Z0-9]+$/.test(shortCode)) {
        throw new Error('Custom shortcode must contain only alphanumeric characters.');
      }
      if (shortenedUrls.some(url => url.shortCode === shortCode)) {
        throw new Error('Custom shortcode already exists. Please choose a different one.');
      }
    }

    const now = new Date();
    const expiresAt = new Date(now.getTime() + validityMinutes * 60000);

    const newUrl = {
      id: uuidv4(),
      originalUrl,
      shortCode,
      createdAt: now.toISOString(),
      expiresAt: expiresAt.toISOString(),
      validityMinutes,
      clickCount: 0,
      location: mockLocations[Math.floor(Math.random() * mockLocations.length)]
    };

    setShortenedUrls(prev => [...prev, newUrl]);
    
    // Log the creation (simulating logging middleware)
    console.log('[URL_SHORTENER_LOG]', {
      action: 'CREATE',
      shortCode: newUrl.shortCode,
      originalUrl: newUrl.originalUrl,
      timestamp: new Date().toISOString()
    });

    return newUrl;
  };

  const handleRedirect = (shortCode) => {
    const url = shortenedUrls.find(u => u.shortCode === shortCode);
    if (url) {
      const now = new Date();
      const expiresAt = new Date(url.expiresAt);
      
      if (now > expiresAt) {
        console.log('[URL_SHORTENER_LOG]', {
          action: 'REDIRECT_EXPIRED',
          shortCode,
          timestamp: new Date().toISOString()
        });
        return { error: 'This shortened URL has expired.' };
      }

      // Increment click count
      setShortenedUrls(prev => 
        prev.map(u => u.shortCode === shortCode ? { ...u, clickCount: u.clickCount + 1 } : u)
      );

      console.log('[URL_SHORTENER_LOG]', {
        action: 'REDIRECT_SUCCESS',
        shortCode,
        originalUrl: url.originalUrl,
        clickCount: url.clickCount + 1,
        timestamp: new Date().toISOString()
      });

      return { originalUrl: url.originalUrl };
    }
    
    console.log('[URL_SHORTENER_LOG]', {
      action: 'REDIRECT_NOT_FOUND',
      shortCode,
      timestamp: new Date().toISOString()
    });
    
    return { error: 'Shortened URL not found.' };
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              URL Shortener
            </Typography>
            <Button color="inherit" component={Link} to="/">
              Shortener
            </Button>
            <Button color="inherit" component={Link} to="/statistics">
              Statistics
            </Button>
          </Toolbar>
        </AppBar>
        
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
          <Routes>
            <Route 
              path="/" 
              element={
                <URLShortenerPage 
                  onCreateShortUrl={createShortUrl}
                  shortenedUrls={shortenedUrls}
                />
              } 
            />
            <Route 
              path="/statistics" 
              element={<StatisticsPage shortenedUrls={shortenedUrls} />} 
            />
            <Route 
              path="/:shortCode" 
              element={<RedirectHandler onRedirect={handleRedirect} />} 
            />
          </Routes>
        </Container>
      </Router>
    </ThemeProvider>
  );
}

export default App;
