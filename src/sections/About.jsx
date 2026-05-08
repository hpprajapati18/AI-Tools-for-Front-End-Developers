import React from 'react';
import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import { Terminal, Lightbulb, Public } from '@mui/icons-material';

const About = () => {
  const cards = [
    { icon: <Terminal sx={{ fontSize: 32, color: '#00f0ff' }} />, title: 'Clean Architecture', desc: 'Writing scalable, modular React hooks and structure is my priority.' },
    { icon: <Lightbulb sx={{ fontSize: 32, color: '#8a2be2' }} />, title: 'Creative Solutions', desc: 'Finding elegant logic to solve layout and state-management problems.' },
    { icon: <Public sx={{ fontSize: 32, color: '#0066ff' }} />, title: 'Web Performance', desc: 'Building lightning-fast web applications optimized with Vite.' },
  ];

  return (
    <Box id="about" sx={{ py: 15, position: 'relative' }}>
      <Container maxWidth="lg">
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.8 }}>
          <Typography variant="h2" sx={{ mb: 2, textAlign: 'center' }}>
            About <span style={{ color: '#00f0ff' }}>Me</span>
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 8, textAlign: 'center', maxWidth: '800px', mx: 'auto', lineHeight: 1.8 }}>
            Motivated and detail-oriented BCA graduate with strong fundamentals in HTML, CSS, JavaScript and currently learning MERN Stack. Looking for an entry-level position where I can apply my frontend skills, learn new technologies, and grow as a professional web developer.
          </Typography>
        </motion.div>

        <Grid container spacing={4}>
          {cards.map((card, index) => (
            <Grid item xs={12} md={4} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                style={{ height: '100%' }}
              >
                <Paper
                  className="glass-panel hoverable"
                  sx={{
                    p: 4, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': { transform: 'translateY(-10px)', boxShadow: '0 15px 30px rgba(0, 240, 255, 0.15)', borderColor: 'rgba(0, 240, 255, 0.3)' }
                  }}
                >
                  <Box sx={{ mb: 3, p: 2, borderRadius: '12px', background: 'rgba(255, 255, 255, 0.03)' }}>
                    {card.icon}
                  </Box>
                  <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>{card.title}</Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>{card.desc}</Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
