'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import Link from 'next/link';
import { tools } from '@/data/tools';
import ToolCard from '@/components/ToolCard';
import EnhancedFilter from '@/components/EnhancedFilter';
import Header from '@/components/Header';
import FeatureDialog from '@/components/FeatureDialog';
import WelcomeDialog from '@/components/WelcomeDialog';
import { filterToolsByCategory, searchTools } from '@/lib/utils';

const stats = [
  { figure: '80%', label: 'research time saved' },
  { figure: '15+', label: 'categories covered' },
  { figure: '24/7', label: 'updated with new tools' },
];

const finderSteps = [
  {
    n: '1',
    title: 'answer a few questions',
    line: 'purpose, experience, budget and the features you need',
  },
  {
    n: '2',
    title: 'get matched',
    line: 'a shortlist ranked against your answers, not a popular list',
  },
  {
    n: '3',
    title: 'read the reasoning',
    line: 'groq ai writes a short note on why each pick fits',
  },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProfession, setSelectedProfession] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [featureDialogOpen, setFeatureDialogOpen] = useState(false);

  // Promo opens on first real interaction with the catalogue — never a timer over the hero.
  const initialFilters = useRef({ searchQuery, selectedCategory, selectedProfession, selectedDifficulty });
  useEffect(() => {
    const i = initialFilters.current;
    const changed =
      searchQuery !== i.searchQuery ||
      selectedCategory !== i.selectedCategory ||
      selectedProfession !== i.selectedProfession ||
      selectedDifficulty !== i.selectedDifficulty;
    if (changed && !localStorage.getItem('hasSeenFinderDialog')) {
      setFeatureDialogOpen(true);
      localStorage.setItem('hasSeenFinderDialog', 'true');
    }
  }, [searchQuery, selectedCategory, selectedProfession, selectedDifficulty]);

  const filteredTools = useMemo(() => {
    let result = tools;

    result = filterToolsByCategory(result, selectedCategory);
    result = searchTools(result, searchQuery);

    // Filter by profession (based on tags and categories)
    if (selectedProfession !== 'all') {
      result = result.filter(tool => {
        const professionTags = {
          developer: ['programming', 'code', 'development'],
          designer: ['design', 'image', 'creative', 'art'],
          marketer: ['marketing', 'seo', 'content', 'analytics'],
          writer: ['writing', 'text', 'content'],
          business: ['business', 'productivity', 'management'],
          student: ['education', 'learning', 'research'],
        };

        const relevantTags = professionTags[selectedProfession as keyof typeof professionTags] || [];
        const toolTags = tool.tags.map(tag => tag.toLowerCase());
        const toolCategories = tool.category.map(cat => cat.toLowerCase());

        return relevantTags.some(tag =>
          toolTags.some(toolTag => toolTag.includes(tag)) ||
          toolCategories.some(cat => cat.includes(tag))
        );
      });
    }

    // Filter by difficulty (simulated based on pricing and complexity)
    if (selectedDifficulty !== 'all') {
      result = result.filter(tool => {
        // Simple logic: free tools are beginner-friendly, paid tools are intermediate/advanced
        if (selectedDifficulty === 'beginner') {
          return tool.pricing === 'free' || tool.tags.includes('beginner-friendly');
        } else if (selectedDifficulty === 'intermediate') {
          return tool.pricing === 'freemium' || tool.tags.includes('intermediate');
        } else if (selectedDifficulty === 'advanced') {
          return tool.pricing === 'paid' || tool.tags.includes('advanced');
        }
        return true;
      });
    }

    return result;
  }, [searchQuery, selectedCategory, selectedProfession, selectedDifficulty]);

  return (
    <>
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <Container maxWidth={false} disableGutters sx={{ maxWidth: 'var(--container)', mx: 'auto', px: 'var(--gutter)' }}>

        {/* Hero — Banner posture, Stat-Led; the register strip anchors the first screen */}
        <Box
          component="section"
          sx={{
            minHeight: { xs: 'auto', md: 'calc(100svh - 80px)' },
            display: 'flex',
            flexDirection: 'column',
            py: { xs: 6, md: 8 },
          }}
        >
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: { xs: 1, md: 3 } }}>
              <Typography
                component="span"
                sx={{
                  fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
                  fontWeight: 300,
                  fontSize: { xs: '4.5rem', sm: '6rem', md: '8rem', lg: '9rem' },
                  lineHeight: 0.9,
                  letterSpacing: 'var(--tracking-display)',
                  color: 'primary.main',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                100+
              </Typography>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2rem', sm: '3rem', md: '3.75rem' },
                  maxWidth: '20ch',
                }}
              >
                ai tools tested so you don’t have to
              </Typography>
            </Box>

            <Typography
              variant="subtitle1"
              sx={{
                mt: { xs: 2, md: 3 },
                maxWidth: '52ch',
                color: 'text.secondary',
              }}
            >
              find the right tool for your work in minutes, not hours. for developers, designers, marketers, writers and students.
            </Typography>

            <Box sx={{ display: 'flex', gap: 1.5, mt: { xs: 3, md: 4 }, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                href="#catalogue"
                sx={{ minHeight: 48, px: 3 }}
              >
                browse the catalogue
              </Button>
              <Button
                variant="outlined"
                size="large"
                component={Link}
                href="/tools/finder"
                sx={{ minHeight: 48, px: 3 }}
              >
                try the ai finder
              </Button>
            </Box>
          </Box>

          {/* The register — the signature strip at the foot of the first screen */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'repeat(3, minmax(0, 1fr))' },
              borderTop: '1px solid',
              borderColor: 'divider',
              mt: { xs: 6, md: 0 },
              pt: { xs: 3, md: 4 },
            }}
          >
            {stats.map((stat, i) => (
              <Box
                key={stat.label}
                sx={{
                  pl: i === 0 ? 0 : { xs: 3, md: 4 },
                  py: { xs: 1.5, md: 0 },
                  borderLeft: i === 0 ? 'none' : '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Typography
                  sx={{
                    fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
                    fontWeight: 300,
                    fontSize: { xs: '2.25rem', md: '3rem' },
                    lineHeight: 0.9,
                    letterSpacing: 'var(--tracking-display)',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {stat.figure}
                </Typography>
                <Typography
                  sx={{
                    mt: 1,
                    fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
                    fontWeight: 500,
                    fontSize: '0.9rem',
                    textTransform: 'lowercase',
                    color: 'text.secondary',
                  }}
                >
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* The catalogue */}
        <Box component="section" id="catalogue" sx={{ scrollMarginTop: 'var(--space-3xl)', mb: 'var(--section-gap)' }}>
          <Typography variant="h2" sx={{ mb: 1 }}>
            the catalogue, by hand
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 'var(--space-2xl)' }}>
            every entry reviewed, priced and tagged by hand
          </Typography>

          <Box sx={{ mb: 4 }}>
            <EnhancedFilter
              selectedCategory={selectedCategory}
              selectedProfession={selectedProfession}
              selectedDifficulty={selectedDifficulty}
              onCategoryChange={setSelectedCategory}
              onProfessionChange={setSelectedProfession}
              onDifficultyChange={setSelectedDifficulty}
            />
          </Box>

          {filteredTools.length > 0 ? (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: 'minmax(0, 1fr)',
                  sm: 'repeat(2, minmax(0, 1fr))',
                  md: 'repeat(3, minmax(0, 1fr))',
                  lg: 'repeat(4, minmax(0, 1fr))',
                },
                gap: { xs: 2, md: 3 },
              }}
            >
              {filteredTools.map((tool, i) => (
                <ToolCard key={tool.id} tool={tool} index={i} />
              ))}
            </Box>
          ) : (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <SearchOffIcon sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
              <Typography variant="h3" color="text.secondary" gutterBottom>
                no tools found
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                try a different search term or category
              </Typography>
            </Box>
          )}
        </Box>

        {/* The way in — ai finder */}
        <Box component="section" sx={{ mb: 'var(--section-gap-s)' }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' }, gap: { xs: 3, md: 4 } }}>
            <Box>
              <Typography variant="h2" sx={{ mb: 1 }}>
                the way in
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '40ch' }}>
                tell the finder what you are building and it picks from the same catalogue
              </Typography>
            </Box>
            <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0 }}>
              {finderSteps.map((step, i) => (
                <Box
                  component="li"
                  key={step.n}
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: '3rem 1fr',
                    columnGap: 3,
                    py: 2.5,
                    borderTop: i === 0 ? 'none' : '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <Typography
                    component="span"
                    sx={{
                      fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
                      fontWeight: 300,
                      fontSize: '2rem',
                      lineHeight: 1,
                      color: 'primary.main',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {step.n}
                  </Typography>
                  <Box>
                    <Typography
                      sx={{
                        fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
                        fontWeight: 500,
                        fontSize: 'var(--text-title)',
                        lineHeight: 1.2,
                        textTransform: 'lowercase',
                      }}
                    >
                      {step.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                      {step.line}
                    </Typography>
                  </Box>
                </Box>
              ))}
              <Box sx={{ pt: 3 }}>
                <Button
                  variant="outlined"
                  component={Link}
                  href="/tools/finder"
                >
                  try the ai finder
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>

      <FeatureDialog
        open={featureDialogOpen}
        onClose={() => setFeatureDialogOpen(false)}
      />
      <WelcomeDialog />
    </>
  );
}
