import React from 'react';
import { Box, Typography, Paper, CardMedia, IconButton } from '@mui/material';
import { GitHub, OpenInNew } from '@mui/icons-material';
import { motion } from 'framer-motion';

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -15, rotateX: 5, rotateY: 5, scale: 1.02 }}
      style={{ height: '100%', perspective: '1000px' }}
      className="hoverable"
    >
      <Paper
        className="glass-panel"
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden',
          borderColor: 'rgba(255, 255, 255, 0.05)',
        }}
      >
        <Box position="relative" overflow="hidden">
          <CardMedia
            component="img"
            height="200"
            image={project.image}
            alt={project.title}
            sx={{ transition: 'transform 0.5s ease', '&:hover': { transform: 'scale(1.1)' } }}
          />
          <Box
            position="absolute"
            top={0} left={0} right={0} bottom={0}
            sx={{ background: 'linear-gradient(to bottom, transparent, rgba(5,5,5,0.95))' }}
          />
        </Box>

        <Box p={3} display="flex" flexDirection="column" sx={{ flexGrow: 1, position: 'relative', zIndex: 2, mt: -6 }}>
          <Typography variant="h5" fontWeight="bold" mb={1} sx={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
            {project.title}
          </Typography>
          
          <Box display="flex" flexWrap="wrap" gap={1} mb={2}>
            {project.tags.map((tag) => (
              <Typography
                key={tag}
                variant="caption"
                sx={{
                  background: 'rgba(0, 240, 255, 0.1)',
                  color: '#00f0ff', px: 1, py: 0.5, borderRadius: '4px',
                  border: '1px solid rgba(0, 240, 255, 0.2)',
                }}
              >
                {tag}
              </Typography>
            ))}
          </Box>
          
          <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1, mb: 3 }}>
            {project.desc}
          </Typography>

          <Box display="flex" gap={2}>
            <IconButton href={project.github} size="small" sx={{ color: 'white', '&:hover': { color: '#00f0ff', background: 'rgba(0, 240, 255, 0.1)' } }}>
              <GitHub sx={{ fontSize: 20 }} />
            </IconButton>
            <IconButton href={project.live} size="small" sx={{ color: 'white', '&:hover': { color: '#8a2be2', background: 'rgba(138, 43, 226, 0.1)' } }}>
              <OpenInNew sx={{ fontSize: 20 }} />
            </IconButton>
          </Box>
        </Box>
      </Paper>
    </motion.div>
  );
};

export default ProjectCard;
