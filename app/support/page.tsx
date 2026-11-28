import { Metadata } from 'next';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Header from '@/components/Header';

export const metadata: Metadata = {
  title: 'Support CURIUSAI - Help Us Grow',
  description: 'Support CURIUSAI to help us continue providing the best AI tools discovery platform. Your contribution helps us maintain and improve our services.',
};

const items = [
  {
    title: 'platform maintenance',
    body: 'Keep our servers running and ensure smooth performance for all users',
  },
  {
    title: 'new tools discovery',
    body: 'Research and add more innovative AI tools to our database',
  },
  {
    title: 'feature improvements',
    body: 'Develop new features and enhance user experience',
  },
  {
    title: 'community support',
    body: 'Provide support and resources for our growing community',
  },
];

export default function SupportPage() {
  return (
    <>
      <Header showSearch={false} />
      <Container maxWidth={false} disableGutters sx={{ maxWidth: 'var(--container)', mx: 'auto', px: 'var(--gutter)', py: { xs: 4, md: 8 } }}>
        <Box sx={{ maxWidth: '52ch', mb: 'var(--space-2xl)' }}>
          <Typography variant="h1" component="h1" sx={{ fontSize: { xs: '2.5rem', md: '3.75rem' }, mb: 1 }}>
            support curiusai
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            help us continue providing the best ai tools discovery platform
          </Typography>
        </Box>

        <Box sx={{ maxWidth: '65ch' }}>
          <Typography
            component="h2"
            sx={{
              fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
              fontWeight: 500,
              fontSize: { xs: '1.25rem', sm: '1.5rem' },
              textTransform: 'lowercase',
              mb: 2,
              pb: 2,
              borderBottom: '1px solid',
              borderColor: 'divider',
            }}
          >
            why support us?
          </Typography>

          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 5 }}>
            Your contribution helps us maintain and improve this platform, ensuring we can continue to provide valuable AI tools discovery services to our community.
          </Typography>
        </Box>

        <Grid container spacing={3} sx={{ mb: 8 }}>
          {items.map((item) => (
            <Grid item xs={12} sm={6} key={item.title} sx={{ minWidth: 0 }}>
              <Box
                sx={{
                  height: '100%',
                  p: 3,
                  bgcolor: 'background.paper',
                  borderRadius: 4,
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Typography
                  component="h3"
                  sx={{
                    fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
                    fontWeight: 500,
                    fontSize: 'var(--text-md)',
                    textTransform: 'lowercase',
                    color: 'primary.main',
                    mb: 1,
                  }}
                >
                  {item.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {item.body}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ maxWidth: '52ch' }}>
          <Typography
            component="h2"
            sx={{
              fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
              fontWeight: 500,
              fontSize: { xs: '1.25rem', sm: '1.5rem' },
              textTransform: 'lowercase',
              mb: 2,
              pb: 2,
              borderBottom: '1px solid',
              borderColor: 'divider',
            }}
          >
            support our work
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
            Click below to make a secure donation through PayPal.
          </Typography>

          <Button
            variant="contained"
            color="primary"
            size="large"
            href="https://www.paypal.com/ncp/payment/U939WZRT6WKZS"
            target="_blank"
            rel="noopener noreferrer"
            sx={{ minHeight: 48, minWidth: '200px' }}
          >
            donate with paypal
          </Button>

          <Typography variant="caption" sx={{ color: 'text.secondary', mt: 2, display: 'block' }}>
            Secure payment powered by PayPal
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 4 }}>
            Every contribution, no matter the size, makes a difference. Thank you for supporting CURIUSAI.
          </Typography>
        </Box>
      </Container>
    </>
  );
}
