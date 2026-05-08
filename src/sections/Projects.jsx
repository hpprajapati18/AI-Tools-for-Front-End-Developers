import React from 'react';
import { Box, Container, Typography, Grid, Paper, Button, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import { ArrowOutward, GitHub } from '@mui/icons-material';

const Projects = () => {
  const projects = [
    {
      title: 'Neon E-Commerce',
      type: 'Full Stack Architecture',
      desc: 'A robust e-commerce engine engineered with a seamless Redux state management system and secure Stripe payment processing. Designed for instantaneous load times and unparalleled visual engagement.',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1400&q=80',
      tags: ['React', 'Redux Toolkit', 'Stripe API', 'Node.js'],
      github: '#',
      live: '#',
    },
    {
      title: 'Antigravity Dashboard',
      type: 'Enterprise Analytics',
      desc: 'A mission-ready analytics dashboard emphasizing data legibility. Incorporating real-time socket connections, deeply integrated UI components, and fluid micro-interactions.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80',
      tags: ['React', 'Chart.js', 'Framer Motion', 'REST API'],
      github: '#',
      live: '#',
    },
    {
      title: 'Cosmic Connect',
      type: 'Real-time Communications',
      desc: 'A globally connected messaging interface empowering users with secure WebSockets. Built carefully with typing indicators, soft page transitions, and continuous online status polling.',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1400&q=80',
      tags: ['MERN', 'Socket.io', 'JWT Auth'],
      github: '#',
      live: '#',
    },
  ];

  return (
    <Box id="projects" sx={{ py: { xs: 15, md: 25 }, position: 'relative' }}>
      <Container maxWidth="lg">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>
          <Typography variant="overline" sx={{ color: 'text.secondary', letterSpacing: 4, mb: 1, display: 'block', textAlign: 'center' }}>
            SELECTED WORKS
          </Typography>
          <Typography variant="h2" sx={{ mb: 12, textAlign: 'center', fontWeight: 300, letterSpacing: '-1px' }}>
            Featured <span style={{ fontWeight: 600, color: '#fff' }}>Deployments.</span>
          </Typography>
        </motion.div>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 8, md: 16 } }}>
          {projects.map((project, index) => (
            <Box
              component={motion.div}
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              sx={{ position: 'relative', width: '100%' }}
            >
              <Paper
                elevation={0}
                sx={{
                  overflow: 'hidden',
                  background: 'rgba(10, 10, 10, 0.4)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.04)',
                  borderRadius: '24px',
                  transition: 'border-color 0.6s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                  '&:hover': {
                    borderColor: 'rgba(255, 255, 255, 0.15)',
                    '& .project-image': { transform: 'scale(1.05)' },
                    '& .project-overlay': { opacity: 0 }
                  }
                }}
              >
                <Grid container>
                  {/* Text Container - Extremely Minimal and Refined */}
                  <Grid item xs={12} md={5} sx={{ p: { xs: 4, md: 8 }, zIndex: 2, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <Typography variant="caption" sx={{ color: '#00f0ff', letterSpacing: 2, fontWeight: 600, mb: 2, display: 'block', textTransform: 'uppercase' }}>
                      0{index + 1} — {project.type}
                    </Typography>
                    
                    <Typography variant="h3" sx={{ mb: 3, fontWeight: 500, letterSpacing: '-1px', color: '#fff' }}>
                      {project.title}
                    </Typography>

                    <Typography variant="body1" sx={{ color: 'text.secondary', mb: 5, lineHeight: 1.8, fontSize: '1.05rem', fontWeight: 300 }}>
                      {project.desc}
                    </Typography>

                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 6 }}>
                      {project.tags.map((tag) => (
                        <Chip
                          key={tag}
                          label={tag}
                          sx={{ 
                            background: 'transparent',
                            color: '#a0a0a0', 
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '100px',
                            fontWeight: 400,
                            px: 1,
                            transition: 'color 0.3s, border-color 0.3s',
                            '&:hover': { color: '#fff', borderColor: '#00f0ff' }
                          }}
                        />
                      ))}
                    </Box>

                    <Box sx={{ display: 'flex', gap: 3, mt: 'auto' }}>
                      <Button
                        href={project.live}
                        endIcon={<ArrowOutward sx={{ fontSize: 16 }} />}
                        sx={{ 
                          color: '#fff', px: 0, '&:hover': { background: 'transparent', color: '#00f0ff' }, 
                          fontSize: '0.95rem', fontWeight: 500, letterSpacing: 1,
                          borderBottom: '1px solid rgba(255,255,255,0.2)', borderRadius: 0,
                          pb: 0.5
                        }}
                      >
                        Explore Project
                      </Button>

                      <Button
                        href={project.github}
                        endIcon={<GitHub sx={{ fontSize: 16 }} />}
                        sx={{ 
                          color: '#a0a0a0', px: 0, '&:hover': { background: 'transparent', color: '#fff' }, 
                          fontSize: '0.95rem', fontWeight: 400, letterSpacing: 1,
                          pb: 0.5
                        }}
                      >
                        Repository
                      </Button>
                    </Box>
                  </Grid>

                  {/* Image Container - Studio Style */}
                  <Grid item xs={12} md={7} sx={{ display: 'flex' }}>
                    <Box sx={{ position: 'relative', width: '100%', height: '100%', minHeight: '300px', display: 'flex' }}>
                      <Box
                        component="img"
                        className="project-image"
                        src={project.image}
                        alt={project.title}
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      />
                      {/* Soft gradient connecting the text to the image */}
                      <Box 
                        sx={{ 
                          position: 'absolute', top: 0, left: -1, width: '20%', height: '100%', 
                          background: 'linear-gradient(to right, rgba(10,10,10,0.6) 0%, transparent 100%)',
                          display: { xs: 'none', md: 'block' }
                        }} 
                      />
                    </Box>
                  </Grid>
                </Grid>
              </Paper>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Projects;
