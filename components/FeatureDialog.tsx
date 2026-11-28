'use client';

import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Link from 'next/link';

interface FeatureDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function FeatureDialog({ open, onClose }: FeatureDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="h5" component="span" sx={{ fontWeight: 500, textTransform: 'lowercase' }}>
            introducing ai tool finder
          </Typography>
          <Chip
            label="beta"
            size="small"
            sx={{ backgroundColor: 'primary.light', color: 'primary.dark', fontSize: '0.75rem' }}
          />
        </Box>
      </DialogTitle>

      <DialogContent>
        <Typography variant="body1" paragraph sx={{ mt: 1 }}>
          Discover the perfect AI tools for your needs with our new intelligent recommendation system.
        </Typography>

        <Box sx={{ mb: 3 }}>
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 500, mb: 0.5, textTransform: 'lowercase' }}>
              personalized recommendations
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Answer a few simple questions and get AI-powered tool suggestions tailored to your specific requirements
            </Typography>
          </Box>

          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 500, mb: 0.5, textTransform: 'lowercase' }}>
              smart matching algorithm
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Our algorithm analyzes your purpose, experience level, budget, and preferences to find the best matches
            </Typography>
          </Box>

          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 500, mb: 0.5, textTransform: 'lowercase' }}>
              powered by groq ai
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Get intelligent insights and explanations for each recommendation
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
            Save time and find the right tools faster.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button onClick={onClose} variant="outlined">
          maybe later
        </Button>
        <Button
          component={Link}
          href="/tools/finder"
          variant="contained"
          size="large"
          onClick={onClose}
        >
          try it now
        </Button>
      </DialogActions>
    </Dialog>
  );
}
