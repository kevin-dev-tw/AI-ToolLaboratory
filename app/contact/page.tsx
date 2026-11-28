import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import EmailIcon from '@mui/icons-material/Email';
import Link from 'next/link';
import Header from '@/components/Header';

const sectionHead = {
  fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
  fontWeight: 500,
  fontSize: { xs: '1.25rem', sm: '1.5rem' },
  textTransform: 'lowercase',
  mt: { xs: 4, md: 6 },
  mb: 2,
  pb: 2,
  borderBottom: '1px solid',
  borderColor: 'divider',
} as const;

export default function ContactPage() {
  return (
    <>
      <Header showSearch={false} />
      <Container maxWidth={false} disableGutters sx={{ maxWidth: 'var(--container)', mx: 'auto', px: 'var(--gutter)', py: { xs: 4, md: 8 } }}>
        <Box sx={{ maxWidth: '52ch' }}>
          <Typography variant="h1" component="h1" sx={{ fontSize: { xs: '2.5rem', md: '3.75rem' }, mb: 1 }}>
            contact
          </Typography>

          <Typography variant="body1" paragraph>
            We’d love to hear from you. Whether you have questions about AI tools, want to suggest a new tool for our database, or need help with anything related to CURIUSAI, we’re here to help.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            get in touch
          </Typography>

          <Typography variant="body1" paragraph sx={{ mb: 3 }}>
            Feel free to reach out to us with any questions, suggestions, or feedback.
          </Typography>

          <Button
            component={Link}
            href="mailto:tyouxipindao@gmail.com"
            variant="contained"
            size="large"
            startIcon={<EmailIcon />}
            sx={{ minHeight: 48 }}
          >
            send email
          </Button>

          <Typography sx={sectionHead} component="h2">
            details
          </Typography>

          <Box component="dl" sx={{ m: 0 }}>
            <Box sx={{ display: 'flex', gap: 2, py: 1.5, borderBottom: '1px solid', borderColor: 'divider' }}>
              <Typography component="dt" variant="body2" color="text.secondary" sx={{ minWidth: 120 }}>
                email
              </Typography>
              <Typography component="dd" variant="body2" sx={{ m: 0 }}>
                <Link href="mailto:tyouxipindao@gmail.com" style={{ color: 'inherit' }}>tyouxipindao@gmail.com</Link>
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, py: 1.5, borderBottom: '1px solid', borderColor: 'divider' }}>
              <Typography component="dt" variant="body2" color="text.secondary" sx={{ minWidth: 120 }}>
                response time
              </Typography>
              <Typography component="dd" variant="body2" sx={{ m: 0 }}>
                usually within 24 to 48 hours
              </Typography>
            </Box>
          </Box>
        </Box>
      </Container>
    </>
  );
}
