'use client';

import { useEffect, useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';

export default function WelcomeDialog() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(true);
  }, []);

  const handleClose = () => setOpen(false);

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="h5" component="span" sx={{ fontWeight: 500, textTransform: 'lowercase' }}>
            welcome to the new curiusai
          </Typography>
          <Chip
            label="new look"
            size="small"
            sx={{ backgroundColor: 'primary.light', color: 'primary.dark', fontSize: '0.75rem' }}
          />
        </Box>
      </DialogTitle>

      <DialogContent>
        <Typography variant="body1" paragraph sx={{ mt: 1 }}>
          CURIUSAI has been fully redesigned — the same catalogue of ai tools, rebuilt with a cleaner, faster interface.
        </Typography>

        <Box sx={{ mb: 3 }}>
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 500, mb: 0.5, textTransform: 'lowercase' }}>
              refreshed interface
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Every page rebuilt with a calmer ultraviolet design, clearer type and smoother browsing
            </Typography>
          </Box>

          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 500, mb: 0.5, textTransform: 'lowercase' }}>
              clearer catalogue
            </Typography>
            <Typography variant="body2" color="text.secondary">
              The same 100+ ai tools you know, easier to search, filter and compare
            </Typography>
          </Box>

          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 500, mb: 0.5, textTransform: 'lowercase' }}>
              same mission
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Still your curious guide to the best ai tools — just easier on the eyes
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            bgcolor: 'primary.light',
            color: 'primary.dark',
            p: 2,
            borderRadius: 4,
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            Everything you need is still here — just easier to find.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button onClick={handleClose} variant="contained" size="large">
          start exploring
        </Button>
      </DialogActions>
    </Dialog>
  );
}
