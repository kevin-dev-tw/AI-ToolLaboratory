import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import ScienceIcon from '@mui/icons-material/Science';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SpeedIcon from '@mui/icons-material/Speed';
import SecurityIcon from '@mui/icons-material/Security';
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

const values = [
  {
    icon: <ScienceIcon sx={{ fontSize: 22 }} />,
    title: 'innovation',
    body: 'We stay at the forefront of AI technology to bring you the latest and most innovative tools.',
  },
  {
    icon: <TrendingUpIcon sx={{ fontSize: 22 }} />,
    title: 'quality',
    body: 'Every tool in our laboratory is carefully tested and reviewed for effectiveness and reliability.',
  },
  {
    icon: <SpeedIcon sx={{ fontSize: 22 }} />,
    title: 'efficiency',
    body: 'We help you find tools that genuinely improve your productivity and shorten your workflow.',
  },
  {
    icon: <SecurityIcon sx={{ fontSize: 22 }} />,
    title: 'trust',
    body: 'We provide honest, unbiased reviews and recommendations you can rely on.',
  },
];

const categories = [
  'Text Generation & Writing Assistants',
  'Image Generation & Editing',
  'Code Assistance & Development',
  'Video Production & Editing',
  'Voice Synthesis & Audio',
  'Music Generation',
  'Translation & Language',
  'Customer Service & Support',
  '3D Modeling & Design',
  'Education & Learning',
  'Game Development',
  'Marketing Tools',
  'Data Analysis',
  'Design Tools',
];

const reasons = [
  { title: 'Curated Selection:', body: 'Only the best and most useful AI tools make it to our list' },
  { title: 'Detailed Reviews:', body: 'Comprehensive information about each tool’s features and capabilities' },
  { title: 'Regular Updates:', body: 'We continuously add new tools and update existing reviews' },
  { title: 'User-Friendly Interface:', body: 'Easy search and filtering to find exactly what you need' },
  { title: 'Free Access:', body: 'All our information is completely free to access' },
];

export default function AboutPage() {
  return (
    <>
      <Header showSearch={false} />
      <Container maxWidth={false} disableGutters sx={{ maxWidth: 'var(--container)', mx: 'auto', px: 'var(--gutter)', py: { xs: 4, md: 8 } }}>
        <Box sx={{ maxWidth: '65ch' }}>
          <Typography variant="h1" component="h1" sx={{ fontSize: { xs: '2.5rem', md: '3.75rem' }, mb: 1 }}>
            about curiusai
          </Typography>

          <Typography sx={sectionHead} component="h2">
            our mission
          </Typography>

          <Typography variant="body1" paragraph>
            CURIUSAI is your curious guide to discovering the most effective AI tools to enhance your productivity and creativity. We help professionals, creators, and businesses explore the rapidly evolving world of artificial intelligence with curiosity and confidence.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            what we do
          </Typography>

          <Typography variant="body1" paragraph>
            We carefully curate and review 100+ AI tools across 16 different categories, from text generation and image creation to code assistance and video production. Each tool is thoroughly evaluated to ensure it meets our standards for quality, usability, and value.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            our values
          </Typography>
        </Box>

        <Grid container spacing={3} sx={{ mt: 1 }}>
          {values.map((value) => (
            <Grid item xs={12} sm={6} md={3} key={value.title} sx={{ minWidth: 0 }}>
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
                <Box sx={{ color: 'primary.main', mb: 1.5 }}>{value.icon}</Box>
                <Typography variant="h6" component="h3" gutterBottom sx={{ textTransform: 'lowercase' }}>
                  {value.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {value.body}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ maxWidth: '65ch' }}>
          <Typography sx={sectionHead} component="h2">
            our categories
          </Typography>

          <Typography variant="body1" paragraph>
            We cover 16 major categories of AI tools:
          </Typography>

          <Box component="ul" sx={{ pl: 3, mb: 2, listStyleType: 'disc' }}>
            {categories.map((category) => (
              <Typography key={category} component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
                {category}
              </Typography>
            ))}
          </Box>

          <Typography sx={sectionHead} component="h2">
            why choose curiusai?
          </Typography>

          <Typography variant="body1" paragraph>
            In the rapidly growing world of AI tools, it’s easy to get overwhelmed. CURIUSAI cuts through the noise to provide you with:
          </Typography>

          <Box component="ul" sx={{ pl: 3, mb: 2, listStyleType: 'disc' }}>
            {reasons.map((reason) => (
              <Typography key={reason.title} component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
                <strong>{reason.title}</strong> {reason.body}
              </Typography>
            ))}
          </Box>

          <Typography sx={sectionHead} component="h2">
            get started
          </Typography>

          <Typography variant="body1" paragraph>
            Ready to explore the world of AI tools with curiosity? Browse our categories, use our search function to find specific tools, or check out our featured tools to discover the most popular AI solutions available today.
          </Typography>

          <Typography variant="body1" paragraph>
            Developers, marketers, content creators and business professionals will all find tools here to keep pace with the AI field.
          </Typography>
        </Box>
      </Container>
    </>
  );
}
