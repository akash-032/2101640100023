import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Link
} from '@mui/material';
import { Launch, ContentCopy } from '@mui/icons-material';

const StatisticsPage = ({ shortenedUrls }) => {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const formatUrl = (url, maxLength = 50) => {
    return url.length > maxLength ? url.substring(0, maxLength) + '...' : url;
  };

  const getStatus = (expiresAt) => {
    const now = new Date();
    const expires = new Date(expiresAt);
    return now > expires ? 'Expired' : 'Active';
  };

  const getStatusColor = (expiresAt) => {
    const now = new Date();
    const expires = new Date(expiresAt);
    return now > expires ? 'error' : 'success';
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        URL Statistics
      </Typography>
      
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            All Shortened URLs ({shortenedUrls.length})
          </Typography>
          
          {shortenedUrls.length === 0 ? (
            <Typography color="textSecondary" sx={{ textAlign: 'center', py: 4 }}>
              No URLs have been shortened yet. Go to the shortener page to create some!
            </Typography>
          ) : (
            <TableContainer component={Paper} sx={{ mt: 2 }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Short URL</TableCell>
                    <TableCell>Original URL</TableCell>
                    <TableCell>Created</TableCell>
                    <TableCell>Expires</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Clicks</TableCell>
                    <TableCell>Location</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {shortenedUrls.map((url) => {
                    const shortUrl = `${window.location.origin}/${url.shortCode}`;
                    const status = getStatus(url.expiresAt);
                    
                    return (
                      <TableRow key={url.id}>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                            {url.shortCode}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Link
                            href={url.originalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{ textDecoration: 'none' }}
                          >
                            {formatUrl(url.originalUrl)}
                          </Link>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {formatDate(url.createdAt)}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {formatDate(url.expiresAt)}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={status}
                            color={getStatusColor(url.expiresAt)}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                            {url.clickCount}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {url.location}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Box display="flex" gap={1}>
                            <IconButton
                              size="small"
                              onClick={() => copyToClipboard(shortUrl)}
                              title="Copy short URL"
                            >
                              <ContentCopy fontSize="small" />
                            </IconButton>
                            <IconButton
                              size="small"
                              onClick={() => window.open(url.originalUrl, '_blank')}
                              title="Open original URL"
                            >
                              <Launch fontSize="small" />
                            </IconButton>
                          </Box>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default StatisticsPage;
