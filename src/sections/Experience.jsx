import React from 'react';
import { Box, Container, Typography, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import { School, Work } from '@mui/icons-material';

const Experience = () => {
  const experiences = [
    {
      title: 'MERN Stack Course',
      place: 'TOPS Technologies, Ahmedabad',
      date: '2025 (Ongoing)',
      desc: 'Mastering full-stack web development with MongoDB, Express, React, and Node.js.',
      icon: <Work />,
      color: '#00f0ff'
    },
    {
      title: 'Bachelor of Computer Applications (BCA)',
      place: 'B.K. Mehta IT Centre, Palanpur',
      date: '2022 - 2025 (Completed: 2025)',
      desc: 'Focused on UI/UX, Javascript ecosystem, and software architecture.',
      icon: <School />,
      color: '#8a2be2'
    }
  ];

  return (
    <Box id="experience" sx={{ py: 15, position: 'relative', background: 'rgba(20, 20, 20, 0.3)' }}>
      <Container maxWidth="md">
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.8 }}>
          <Typography variant="h2" sx={{ mb: 2, textAlign: 'center' }}>
            Experience & <span style={{ color: '#8a2be2' }}>Education</span>
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 10, textAlign: 'center' }}>
            My professional Journey so far.
          </Typography>
        </motion.div>

        <Box sx={{ position: 'relative' }}>
          {/* Timeline Line */}
          <Box sx={{ position: 'absolute', left: { xs: '30px', md: '50%' }, transform: { md: 'translateX(-50%)' }, width: '2px', height: '100%', background: 'rgba(255,255,255,0.1)' }} />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: index % 2 === 0 ? 'row' : 'row-reverse' }, mb: 6, position: 'relative' }}>
                <Box sx={{ flex: 1, display: { xs: 'none', md: 'block' } }} />

                {/* Center Icon */}
                <Box
                  sx={{
                    position: 'absolute', left: { xs: '30px', md: '50%' }, transform: 'translateX(-50%)',
                    width: 40, height: 40, borderRadius: '50%', background: exp.color, color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2,
                    boxShadow: `0 0 20px ${exp.color}80`
                  }}
                >
                  {exp.icon}
                </Box>

                <Paper
                  className="glass-panel hoverable"
                  sx={{
                    flex: 1, p: 4, ml: { xs: 8, md: index % 2 === 0 ? 0 : 4 }, mr: { md: index % 2 === 0 ? 4 : 0 },
                    borderColor: `rgba(${exp.color === '#00f0ff' ? '0,240,255' : '138,43,226'}, 0.2)`,
                    '&:hover': { transform: 'scale(1.02)' }, transition: 'transform 0.3s'
                  }}
                >
                  <Typography variant="h6" fontWeight="bold" sx={{ color: exp.color }}>{exp.title}</Typography>
                  <Typography variant="subtitle2" color="text.primary" sx={{ mb: 1 }}>{exp.place}</Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>{exp.date}</Typography>
                  <Typography variant="body2" color="text.secondary">{exp.desc}</Typography>
                </Paper>
              </Box>
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Experience;
