'use client';

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import { AITool } from '@/data/tools';
import { getPricingLabel } from '@/lib/utils';
import Link from 'next/link';

interface ToolCardProps {
  tool: AITool;
  index?: number;
}

export default function ToolCard({ tool, index }: ToolCardProps) {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        {index !== undefined && (
          <Typography
            component="span"
            sx={{
              display: 'block',
              mb: 1.5,
              fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
              fontWeight: 300,
              fontSize: '1rem',
              lineHeight: 1,
              color: 'primary.main',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {String(index + 1).padStart(2, '0')}
          </Typography>
        )}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1, mb: 1.5 }}>
          <Typography variant="h3" component="h2" sx={{ fontSize: 'var(--text-title)', lineHeight: 1.2 }}>
            {tool.name}
          </Typography>
          <Chip
            label={getPricingLabel(tool.pricing)}
            size="small"
            sx={{
              ml: 1,
              flexShrink: 0,
              backgroundColor: 'primary.light',
              color: 'primary.dark',
              fontSize: '0.75rem',
            }}
          />
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {tool.description}
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
          {tool.tags.slice(0, 3).map((tag, index) => (
            <Chip
              key={index}
              label={tag}
              size="small"
              variant="outlined"
              sx={{ fontSize: '0.75rem', color: 'text.secondary' }}
            />
          ))}
        </Box>
      </CardContent>

      <Box sx={{
        p: 2.5,
        pt: 2,
      }}>
        <Button
          fullWidth
          variant="outlined"
          component={Link}
          href={`/tools/${tool.id}`}
        >
          view details
        </Button>
      </Box>
    </Card>
  );
}
