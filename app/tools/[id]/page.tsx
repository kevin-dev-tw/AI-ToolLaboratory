import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Grid from '@mui/material/Grid';
import Link from 'next/link';
import HomeIcon from '@mui/icons-material/Home';
import LaunchIcon from '@mui/icons-material/Launch';
import Header from '@/components/Header';
import ToolCard from '@/components/ToolCard';
import { tools } from '@/data/tools';
import { getToolDetails } from '@/data/tool-details';
import { getPricingLabel } from '@/lib/utils';

const sectionTitleSx = {
  fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
  fontWeight: 500,
  fontSize: 'var(--text-title)',
  textTransform: 'lowercase' as const,
  mb: 2,
  pb: 2,
  borderBottom: '1px solid',
  borderColor: 'divider',
};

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

export function generateMetadata({ params }: ToolDetailPageProps): Metadata {
  const tool = tools.find((t) => t.id === params.id);
  if (!tool) {
    return {};
  }
  return {
    title: `${tool.name} — review, pricing & alternatives`,
    description: tool.description,
  };
}

export default function ToolDetailPage({ params }: ToolDetailPageProps) {
  const tool = tools.find((t) => t.id === params.id);

  if (!tool) {
    notFound();
  }

  const details = getToolDetails(tool.id);
  const alternatives = tools
    .filter((t) => t.id !== tool.id && t.category.some((c) => tool.category.includes(c)))
    .slice(0, 3);
  const faqJsonLd = details
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: details.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      }
    : null;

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

        {details && (
          <>
            {/* Key Features / Who It's For */}
            <Box sx={{ mb: 5, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 4, md: 6 } }}>
              <Box>
                <Typography sx={sectionTitleSx}>key features</Typography>
                <Box component="ul" sx={{ pl: 2.5, m: 0 }}>
                  {details.keyFeatures.map((feature, index) => (
                    <Typography component="li" key={index} variant="body2" sx={{ mb: 1, lineHeight: 1.6 }}>
                      {feature}
                    </Typography>
                  ))}
                </Box>
              </Box>
              <Box>
                <Typography sx={sectionTitleSx}>who is it for</Typography>
                <Box component="ul" sx={{ pl: 2.5, m: 0 }}>
                  {details.bestFor.map((audience, index) => (
                    <Typography component="li" key={index} variant="body2" sx={{ mb: 1, lineHeight: 1.6 }}>
                      {audience}
                    </Typography>
                  ))}
                </Box>
              </Box>
            </Box>

            {/* Pricing Details */}
            <Box sx={{ mb: 5 }}>
              <Typography sx={sectionTitleSx}>pricing</Typography>
              <Typography variant="body1" sx={{ lineHeight: 1.7, maxWidth: '65ch' }}>
                {details.pricingDetails}
              </Typography>
            </Box>
          </>
        )}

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

        {details && (
          <Box sx={{ mt: 6, p: { xs: 3, md: 4 }, bgcolor: 'grey.200', borderRadius: 4 }}>
            <Typography
              sx={{
                fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
                fontWeight: 500,
                fontSize: 'var(--text-title)',
                textTransform: 'lowercase',
                mb: 2,
              }}
            >
              our verdict
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.7, maxWidth: '65ch' }}>
              {details.verdict}
            </Typography>
          </Box>
        )}

        {alternatives.length > 0 && (
          <Box sx={{ mt: 6 }}>
            <Typography sx={sectionTitleSx}>
              alternatives to {tool.name.toLowerCase()}
            </Typography>
            <Grid container spacing={3}>
              {alternatives.map((alt) => (
                <Grid item xs={12} md={4} key={alt.id}>
                  <ToolCard tool={alt} />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {details && (
          <Box sx={{ mt: 6 }}>
            <Typography sx={sectionTitleSx}>faq</Typography>
            {details.faq.map((item, index) => (
              <Box key={index} sx={{ mb: 3 }}>
                <Typography
                  variant="h3"
                  component="h3"
                  sx={{ fontSize: '1.1rem', fontWeight: 500, mb: 1 }}
                >
                  {item.question}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7, maxWidth: '65ch' }}>
                  {item.answer}
                </Typography>
              </Box>
            ))}
          </Box>
        )}
      </Container>
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
    </>
  );
}
