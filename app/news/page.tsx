import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Link from 'next/link';
import Header from '@/components/Header';

const articles = [
  {
    id: 1,
    title: 'How to Boost Work Efficiency 300% with AI Tools',
    slug: 'boost-work-efficiency-300-with-ai-tools',
    excerpt: 'Discover proven strategies and AI tools that can triple your productivity. Learn how to integrate AI into your daily workflow for maximum efficiency.',
    category: 'Productivity',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'ChatGPT vs Claude: Which One is Right for You?',
    slug: 'chatgpt-vs-claude-comparison',
    excerpt: 'A comprehensive comparison of two leading AI assistants. Find out which one best suits your needs based on features, pricing, and use cases.',
    category: 'Tool Comparison',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Top 10 Best AI Writing Tools in 2026',
    slug: 'top-10-ai-writing-tools-2026',
    excerpt: 'Our curated list of best AI writing assistants for content creators, marketers, and professionals. Compare features, pricing, and capabilities.',
    category: 'Tool Review',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'How to Choose the Right AI Tools: Complete Guide',
    slug: 'how-to-choose-the-right-ai-tools-complete-guide',
    excerpt: 'Navigate the complex world of AI tools with confidence. This comprehensive guide will help you identify, evaluate, and select the perfect AI tools for your specific needs.',
    category: 'Tutorial',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop',
  },
  {
    id: 5,
    title: 'AI Tools Market Trends 2025: Comprehensive Report',
    slug: 'ai-tools-market-trends-2025-report',
    excerpt: 'The AI tools landscape experienced explosive growth in 2025, with unprecedented innovation, investment, and adoption across industries. This comprehensive report analyzes the key trends, emerging technologies, and market dynamics.',
    category: 'Industry Trends',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop',
  },
  {
    id: 6,
    title: 'Deep Dive: Notion AI vs Obsidian AI',
    slug: 'deep-dive-notion-ai-vs-obsidian-ai-comparison',
    excerpt: 'Two powerful AI-enhanced note-taking and knowledge management platforms go head-to-head. We compare their approaches, features, and ideal use cases to help you choose the right tool for your workflow.',
    category: 'Tool Comparison',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop',
  },
];

export default function NewsPage() {
  return (
    <>
      <Header showSearch={false} />
      <Container maxWidth={false} disableGutters sx={{ maxWidth: 'var(--container)', mx: 'auto', px: 'var(--gutter)', py: { xs: 4, md: 8 } }}>
        <Box sx={{ mb: 'var(--space-2xl)' }}>
          <Typography variant="h1" component="h1" sx={{ fontSize: { xs: '2.5rem', md: '3.75rem' }, mb: 1 }}>
            news
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ maxWidth: '52ch' }}>
            the latest ai tools, trends and insights from the laboratory
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {articles.map((article) => (
            <Grid item xs={12} md={6} lg={4} key={article.id} sx={{ minWidth: 0 }}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={article.image}
                  alt={article.title}
                  loading="lazy"
                  sx={{
                    objectFit: 'cover',
                    aspectRatio: '16 / 9',
                    height: 'auto',
                  }}
                />
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
                  <Box sx={{ mb: 2 }}>
                    <Chip
                      label={article.category}
                      size="small"
                      variant="outlined"
                      sx={{ color: 'text.secondary' }}
                    />
                  </Box>

                  <Typography variant="h3" component="h2" gutterBottom sx={{ fontSize: 'var(--text-title)', textTransform: 'none' }}>
                    {article.title}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" paragraph sx={{ flexGrow: 1 }}>
                    {article.excerpt}
                  </Typography>

                  <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
                    Photo by Unsplash
                  </Typography>

                  <Button
                    component={Link}
                    href={`/news/${article.slug}`}
                    variant="outlined"
                    fullWidth
                  >
                    read more
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mt: 8, p: { xs: 3, md: 5 }, bgcolor: 'grey.200', borderRadius: 4 }}>
          <Typography variant="h3" gutterBottom sx={{ textTransform: 'lowercase' }}>
            stay curious
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '52ch' }}>
            more articles coming soon. check back for the latest ai tool updates, reviews and insights.
          </Typography>
        </Box>
      </Container>
    </>
  );
}
