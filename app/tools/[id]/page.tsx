import { notFound } from 'next/navigation';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from 'next/link';
import HomeIcon from '@mui/icons-material/Home';
import LaunchIcon from '@mui/icons-material/Launch';
import Header from '@/components/Header';
import { tools } from '@/data/tools';
import { getPricingLabel } from '@/lib/utils';

interface ToolDetailPageProps {
  params: {
    id: string;
  };
}

export async function generateStaticParams() {
  return tools.map((tool) => ({
    id: tool.id,
  }));
}

export default function ToolDetailPage({ params }: ToolDetailPageProps) {
  const tool = tools.find((t) => t.id === params.id);

  if (!tool) {
    notFound();
  }

  return (
    <>
      <Header showSearch={false} />
      <Container maxWidth={false} disableGutters sx={{ maxWidth: 'var(--container)', mx: 'auto', px: 'var(--gutter)', py: { xs: 3, md: 5 } }}>
        <Breadcrumbs sx={{ mb: 4 }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
            <HomeIcon sx={{ mr: 0.5, fontSize: 20 }} />
            home
          </Link>
          <Typography color="text.primary">{tool.name}</Typography>
        </Breadcrumbs>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3, flexWrap: 'wrap', gap: 2 }}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.25rem', sm: '3rem', md: '3.75rem' },
              textTransform: 'none',
            }}
          >
            {tool.name}
          </Typography>
          <Chip
            label={getPricingLabel(tool.pricing)}
            sx={{
              backgroundColor: 'primary.light',
              color: 'primary.dark',
              mt: 1,
            }}
          />
        </Box>

        <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4, maxWidth: '65ch' }}>
          {tool.description}
        </Typography>

        <Typography variant="body1" paragraph sx={{ mb: 5, lineHeight: 1.7, maxWidth: '65ch' }}>
          {tool.longDescription}
        </Typography>

        {/* Pros and Cons Section */}
        <Box sx={{ mb: 5, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 4, md: 6 } }}>
          {/* Pros */}
          <Box>
            <Typography
              sx={{
                fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
                fontWeight: 500,
                fontSize: 'var(--text-title)',
                textTransform: 'lowercase',
                mb: 2,
                pb: 2,
                borderBottom: '1px solid',
                borderColor: 'divider',
              }}
            >
              pros
            </Typography>
            <Box component="ul" sx={{ pl: 2.5, m: 0 }}>
              {tool.pros.map((pro, index) => (
                <Typography component="li" key={index} variant="body2" sx={{ mb: 1, lineHeight: 1.6 }}>
                  {pro}
                </Typography>
              ))}
            </Box>
          </Box>

          {/* Cons */}
          <Box>
            <Typography
              sx={{
                fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
                fontWeight: 500,
                fontSize: 'var(--text-title)',
                textTransform: 'lowercase',
                mb: 2,
                pb: 2,
                borderBottom: '1px solid',
                borderColor: 'divider',
              }}
            >
              cons
            </Typography>
            <Box component="ul" sx={{ pl: 2.5, m: 0 }}>
              {tool.cons.map((con, index) => (
                <Typography component="li" key={index} variant="body2" sx={{ mb: 1, lineHeight: 1.6 }}>
                  {con}
                </Typography>
              ))}
            </Box>
          </Box>
        </Box>

        <Box sx={{ mb: 5 }}>
          <Typography
            component="span"
            sx={{
              display: 'block',
              mb: 1.5,
              fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
              fontWeight: 500,
              fontSize: '0.875rem',
              textTransform: 'lowercase',
              color: 'text.secondary',
            }}
          >
            tags
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {tool.tags.map((tag, index) => (
              <Chip key={index} label={tag} variant="outlined" sx={{ color: 'text.secondary' }} />
            ))}
          </Box>
        </Box>

        <Button
          variant="contained"
          size="large"
          href={tool.website}
          target="_blank"
          rel="noopener noreferrer"
          startIcon={<LaunchIcon />}
          sx={{ minHeight: 48 }}
        >
          visit website
        </Button>
      </Container>
    </>
  );
}
