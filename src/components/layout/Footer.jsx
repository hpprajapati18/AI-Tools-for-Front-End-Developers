import React from 'react';
import { Box, Container, Typography, Grid, IconButton, Stack, Link } from '@mui/material';
import { GitHub, LinkedIn, Email, LocationOn } from '@mui/icons-material';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', url: '#home' },
    { name: 'About', url: '#about' },
    { name: 'Skills', url: '#skills' },
    { name: 'Projects', url: '#projects' },
    { name: 'Experience', url: '#experience' },
    { name: 'Contact', url: '#contact' },
  ];

  return (
    <Box component="footer" sx={{ pt: 10, pb: 4, mt: 10, position: 'relative', background: 'rgba(5, 5, 5, 0.9)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      {/* Background glow */}
      <Box sx={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '200px', height: '1px', background: 'linear-gradient(90deg, transparent, #00f0ff, transparent)', opacity: 0.5, boxShadow: '0 0 20px #00f0ff' }} />

      <Container maxWidth="lg">
        <Grid container spacing={5} mb={6}>
          {/* Brand & Bio */}
          <Grid item xs={12} md={4}>
            <Typography variant="h5" fontWeight="bold" sx={{ mb: 2, color: '#fff' }}>
              HP<span style={{ color: '#00f0ff' }}>.</span>
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6, maxWidth: '300px' }}>
              Building futuristic web applications with React. Dedicated to creating engaging, accessible, and highly performant digital experiences.
            </Typography>
            <Stack direction="row" spacing={2}>
              <IconButton href="https://github.com/PrajapatiSahab" target="_blank" className="hoverable" sx={{ color: 'text.secondary', background: 'rgba(255,255,255,0.03)', '&:hover': { color: '#00f0ff', background: 'rgba(0, 240, 255, 0.1)' } }}>
                <GitHub fontSize="small" />
              </IconButton>
              <IconButton href="https://linkedin.com/in/" target="_blank" className="hoverable" sx={{ color: 'text.secondary', background: 'rgba(255,255,255,0.03)', '&:hover': { color: '#8a2be2', background: 'rgba(138, 43, 226, 0.1)' } }}>
                <LinkedIn fontSize="small" />
              </IconButton>
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 3, color: '#fff' }}>
              Quick Links
            </Typography>
            <Grid container spacing={2}>
              {quickLinks.map((link) => (
                <Grid item xs={6} key={link.name}>
                  <Link
                    href={link.url}
                    className="hoverable"
                    underline="none"
                    sx={{
                      color: 'text.secondary', transition: 'color 0.2s',
                      display: 'block', mb: 1,
                      '&:hover': { color: '#00f0ff', paddingLeft: '5px' }
                    }}
                  >
                    {link.name}
                  </Link>
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* Contact Details */}
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 3, color: '#fff' }}>
              Contact Context
            </Typography>
            <Stack spacing={2}>
              <Box display="flex" alignItems="center" gap={2}>
                <Email sx={{ color: '#8a2be2', fontSize: 20 }} />
                <Typography variant="body2" color="text.secondary">sahab@example.com</Typography>
              </Box>
              <Box display="flex" alignItems="center" gap={2}>
                <LocationOn sx={{ color: '#00f0ff', fontSize: 20 }} />
                <Typography variant="body2" color="text.secondary">Ahmedabad, Gujarat</Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>

        <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.05)', pt: 4, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} Hanjari Prajapati. All rights reserved.
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Designed & Built with <span style={{ color: '#00f0ff' }}>React</span> & <span style={{ color: '#8a2be2' }}>Vite</span>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
