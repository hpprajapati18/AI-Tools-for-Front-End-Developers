import React, { useState } from 'react';
import { Box, Container, Typography, TextField, Button, Grid, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import { Send } from '@mui/icons-material';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if(formData.name && formData.email && formData.message) {
      alert("Message sending animation complete! (Connect API later)");
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <Box id="contact" sx={{ py: 15, position: 'relative' }}>
      <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '60vw', height: '60vw', background: 'radial-gradient(circle, rgba(138, 43, 226, 0.05) 0%, transparent 60%)', zIndex: -1, pointerEvents: 'none' }} />

      <Container maxWidth="md">
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <Typography variant="h2" sx={{ mb: 2, textAlign: 'center' }}>Let's <span style={{ color: '#8a2be2' }}>Connect</span></Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 8, textAlign: 'center' }}>Have a project in mind? Let's build something futuristic together.</Typography>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
          <Paper className="glass-panel" sx={{ p: { xs: 4, md: 6 } }}>
            <form onSubmit={handleSubmit}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField 
                    fullWidth name="name" label="Name" value={formData.name} onChange={handleChange} required className="hoverable"
                    sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' }, '&:hover fieldset': { borderColor: '#00f0ff' }, '&.Mui-focused fieldset': { borderColor: '#8a2be2' } }, '& .MuiInputLabel-root': { color: 'text.secondary' } }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField 
                    fullWidth name="email" label="Email" type="email" value={formData.email} onChange={handleChange} required className="hoverable"
                    sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' }, '&:hover fieldset': { borderColor: '#00f0ff' }, '&.Mui-focused fieldset': { borderColor: '#8a2be2' } }, '& .MuiInputLabel-root': { color: 'text.secondary' } }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField 
                    fullWidth name="message" label="Message" multiline rows={4} value={formData.message} onChange={handleChange} required className="hoverable"
                    sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' }, '&:hover fieldset': { borderColor: '#00f0ff' }, '&.Mui-focused fieldset': { borderColor: '#8a2be2' } }, '& .MuiInputLabel-root': { color: 'text.secondary' } }}
                  />
                </Grid>
                <Grid item xs={12} sx={{ textAlign: 'center', mt: 2 }}>
                  <Button type="submit" variant="contained" size="large" endIcon={<Send sx={{ fontSize: 18 }} />} className="hoverable" sx={{ px: 5, py: 1.5, background: 'linear-gradient(45deg, #8a2be2 0%, #00f0ff 100%)', '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 8px 25px rgba(138, 43, 226, 0.4)' } }}>
                    Send Message
                  </Button>
                </Grid>
              </Grid>
            </form>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Contact;
