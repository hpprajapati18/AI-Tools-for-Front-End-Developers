import React from 'react';
import { Box, Container, Typography, Button, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import { ArrowForward, Download } from '@mui/icons-material';

const Hero = () => {
  return (
    <Box id="home" sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative' }}>
      
      {/* Background Animated Orbs */}
      <motion.div
        className="floating-bg"
        style={{ width: '40vw', height: '40vw', background: '#8a2be2', top: '-10%', left: '-5%' }}
        animate={{ y: [0, 50, 0], x: [0, 30, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="floating-bg"
        style={{ width: '30vw', height: '30vw', background: '#00f0ff', bottom: '10%', right: '-5%' }}
        animate={{ y: [0, -60, 0], x: [0, -40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 10, pt: 10 }}>
        <Box sx={{ maxWidth: '800px' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Typography variant="subtitle1" color="primary" sx={{ mb: 2, fontWeight: 600, letterSpacing: 2, textShadow: '0 0 10px rgba(0,240,255,0.5)' }}>
              WELCOME TO MY UNIVERSE
            </Typography>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <Typography variant="h1" sx={{ fontSize: { xs: '3rem', md: '5.5rem' }, mb: 2, lineHeight: 1.1 }}>
              Hi, I'm <br />
              <span style={{ color: '#00f0ff' }}>Hanjari Prajapati</span>
            </Typography>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.5rem', md: '2rem' }, color: 'text.secondary', mb: 4, fontWeight: 500 }}>
              Frontend Developer (React / MERN)
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 6, fontSize: '1.1rem', maxWidth: '600px', lineHeight: 1.6 }}>
              I craft next-level digital experiences. Passionate about bringing futuristic UI/UX designs to life with smooth animations, optimal performance, and scalable code architecture.
            </Typography>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
              <Button
                variant="contained" color="primary" size="large" endIcon={<ArrowForward />}
                className="hoverable" href="#projects"
                sx={{ px: 4, py: 1.5, background: 'linear-gradient(45deg, #00f0ff 0%, #0066ff 100%)', boxShadow: '0 4px 15px rgba(0, 240, 255, 0.3)' }}
              >
                View Projects
              </Button>
              <Button
                variant="outlined" color="primary" size="large"
                className="hoverable" href="/Prajapati_Sahab_Resume.pdf" download
                startIcon={<Download />}
                sx={{ px: 4, py: 1.5, borderWidth: 2 }}
              >
                Download Resume
              </Button>
            </Stack>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
};

export default Hero;
