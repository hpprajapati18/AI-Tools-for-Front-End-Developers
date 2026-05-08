import React from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import { motion } from 'framer-motion';

const Skills = () => {
  const skills = [
    { name: 'React.js', level: 90, color: '#61DAFB' },
    { name: 'JavaScript', level: 85, color: '#F7DF1E' },
    { name: 'HTML5 & CSS3', level: 95, color: '#E34F26' },
    { name: 'Material UI / Bootstrap', level: 88, color: '#007FFF' },
    { name: 'Redux', level: 80, color: '#764ABC' },
    { name: 'Node / Express (Basic)', level: 70, color: '#68A063' },
    { name: 'MongoDB', level: 75, color: '#47A248' },
  ];

  return (
    <Box id="skills" sx={{ py: 15, position: 'relative', background: 'rgba(20, 20, 20, 0.3)' }}>
      <Container maxWidth="lg">
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.8 }}>
          <Typography variant="h2" sx={{ mb: 2, textAlign: 'center' }}>
            My <span style={{ color: '#8a2be2' }}>Skills</span>
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 10, textAlign: 'center' }}>
            Core capabilities empowering frontend logic and design.
          </Typography>
        </motion.div>

        <Grid container spacing={6} justifyContent="center">
          {skills.map((skill, index) => (
            <Grid item xs={12} sm={6} md={5} key={index}>
              <Box sx={{ mb: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{skill.name}</Typography>
                  <Typography variant="body2" color="text.secondary">{skill.level}%</Typography>
                </Box>
                <Box
                  sx={{
                    width: '100%', height: '8px', background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '4px', overflow: 'hidden',
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.2 + index * 0.1, ease: 'easeOut' }}
                    style={{
                      height: '100%',
                      background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})`,
                      borderRadius: '4px', boxShadow: `0 0 10px ${skill.color}80`,
                    }}
                  />
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Skills;
