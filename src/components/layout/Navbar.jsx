import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Box, Button, IconButton, useScrollTrigger } from '@mui/material';
import { Code, Menu as MenuIcon, Close as CloseIcon, Download } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

function ElevationScroll(props) {
  const { children, window } = props;
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 50,
    target: window ? window() : undefined,
  });

  return React.cloneElement(children, {
    style: {
      background: trigger ? 'rgba(5, 5, 5, 0.8)' : 'transparent',
      backdropFilter: trigger ? 'blur(12px)' : 'none',
      borderBottom: trigger ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid transparent',
      boxShadow: trigger ? '0 4px 30px rgba(0, 0, 0, 0.1)' : 'none',
      transition: 'all 0.3s ease',
    }
  });
}

const Navbar = (props) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];

  return (
    <>
      <AppBar position="fixed" color="transparent" elevation={0}>
        <ElevationScroll {...props}>
          <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 8 }, py: 1 }}>
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <Box display="flex" alignItems="center" gap={1}>
                <Typography variant="h6" fontWeight="bold" sx={{ color: 'text.primary', cursor: 'pointer' }} className="hoverable">
                  HP<span style={{ color: '#00f0ff' }}>.</span>
                </Typography>
              </Box>
            </motion.div>

            {/* Desktop Nav */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 3 }}>
              {navItems.map((item, i) => (
                <motion.div key={item} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                  <Button
                    href={`#${item.toLowerCase()}`}
                    className="hoverable"
                    sx={{
                      color: 'text.secondary',
                      '&:hover': { color: '#00f0ff', background: 'transparent' }
                    }}
                  >
                    {item}
                  </Button>
                </motion.div>
              ))}

              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
                <Button 
                  variant="outlined" 
                  color="primary" 
                  startIcon={<Download />} 
                  href="/Prajapati_Sahab_Resume.pdf" 
                  download 
                  className="hoverable"
                  sx={{ borderWidth: 2, borderRadius: '20px' }}
                >
                  Resume
                </Button>
              </motion.div>
            </Box>

            {/* Mobile Toggle */}
            <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center' }}>
              <IconButton color="inherit" onClick={() => setMobileOpen(!mobileOpen)} sx={{ color: 'text.primary' }}>
                {mobileOpen ? <CloseIcon /> : <MenuIcon />}
              </IconButton>
            </Box>
          </Toolbar>
        </ElevationScroll>
      </AppBar>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            style={{
              position: 'fixed', top: '70px', left: '5%', width: '90%',
              background: 'rgba(20,20,20,0.95)',
              backdropFilter: 'blur(16px)', borderRadius: '16px',
              border: '1px solid rgba(255,255,255,0.1)',
              padding: '2rem', zIndex: 1000, display: 'flex', flexDirection: 'column', gap: '1rem'
            }}
          >
            {navItems.map((item) => (
              <Button
                key={item} href={`#${item.toLowerCase()}`} fullWidth
                onClick={() => setMobileOpen(false)}
                sx={{ color: 'text.primary', justifyContent: 'flex-start', fontSize: '1.2rem', py: 1.5, '&:hover': { color: '#00f0ff' } }}
              >
                {item}
              </Button>
            ))}
            
            <Button 
              variant="contained" 
              color="primary" 
              startIcon={<Download />} 
              href="/Prajapati_Sahab_Resume.pdf" 
              download 
              fullWidth
              sx={{ mt: 2, padding: '12px' }}
            >
              Download Resume
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
