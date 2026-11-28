import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: { xs: 6, sm: 8 },
        mt: { xs: 8, sm: 12 },
        backgroundColor: 'secondary.dark',
        color: 'primary.contrastText',
      }}
    >
      <Container maxWidth="lg">
        <Box
          role="img"
          aria-label="CURIUSAI"
          sx={{
            display: 'block',
            color: '#d4c7ff',
          }}
        >
          <Box
            component="svg"
            viewBox="0 0 1200 300"
            aria-hidden="true"
            sx={{ display: 'block', width: '100%', height: 'auto', overflow: 'visible' }}
          >
            <text
              x="0"
              y="268"
              textLength="1200"
              lengthAdjust="spacing"
              fill="currentColor"
              style={{
                fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
                fontWeight: 500,
                fontSize: 340,
                letterSpacing: '-0.03em',
              }}
            >
              curiusai
            </text>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
