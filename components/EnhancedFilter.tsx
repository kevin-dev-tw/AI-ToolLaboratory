'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import { categories } from '@/data/categories';

interface EnhancedFilterProps {
  selectedCategory: string;
  selectedProfession: string;
  selectedDifficulty: string;
  onCategoryChange: (slug: string) => void;
  onProfessionChange: (profession: string) => void;
  onDifficultyChange: (difficulty: string) => void;
}

const professions = [
  { id: 'all', name: 'All Professions' },
  { id: 'developer', name: 'Developers' },
  { id: 'designer', name: 'Designers' },
  { id: 'marketer', name: 'Marketers' },
  { id: 'writer', name: 'Writers' },
  { id: 'business', name: 'Business Professionals' },
  { id: 'student', name: 'Students' },
];

const difficulties = [
  { id: 'all', name: 'All Levels' },
  { id: 'beginner', name: 'Beginner Friendly' },
  { id: 'intermediate', name: 'Intermediate' },
  { id: 'advanced', name: 'Advanced' },
];

const groupSx = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'baseline',
  gap: 1,
  py: 1.5,
  borderTop: '1px solid',
  borderColor: 'divider',
  '&:first-of-type': { borderTop: 'none' },
} as const;

const labelSx = {
  flexShrink: 0,
  width: { xs: '100%', sm: '9ch' },
  fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
  fontWeight: 500,
  fontSize: '0.875rem',
  textTransform: 'lowercase',
  color: 'text.secondary',
} as const;

const activeChipSx = {
  backgroundColor: 'primary.main',
  color: 'primary.contrastText',
  '&:hover': { backgroundColor: 'primary.dark' },
} as const;

const idleChipSx = { color: 'text.primary' } as const;

const radioLabelSx = {
  position: 'relative',
  display: 'inline-flex',
  cursor: 'pointer',
  '&:has(input:focus-visible) .MuiChip-root': {
    outline: '2px solid',
    outlineColor: 'primary.main',
    outlineOffset: 2,
  },
} as const;

const srOnlyInputSx = {
  position: 'absolute',
  width: 1,
  height: 1,
  p: 0,
  m: -1,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
} as const;

function RadioChips({
  name,
  options,
  selected,
  onSelect,
}: {
  name: string;
  options: { id: string; name: string }[];
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <>
      {options.map((option) => (
        <Box component="label" key={option.id} sx={radioLabelSx}>
          <Box
            component="input"
            type="radio"
            name={name}
            value={option.id}
            checked={selected === option.id}
            onChange={() => onSelect(option.id)}
            sx={srOnlyInputSx}
          />
          <Chip
            component="span"
            label={option.name.toLowerCase()}
            variant={selected === option.id ? 'filled' : 'outlined'}
            clickable
            sx={selected === option.id ? activeChipSx : idleChipSx}
          />
        </Box>
      ))}
    </>
  );
}

export default function EnhancedFilter({
  selectedCategory,
  selectedProfession,
  selectedDifficulty,
  onCategoryChange,
  onProfessionChange,
  onDifficultyChange,
}: EnhancedFilterProps) {
  return (
    <Box>
      <Box sx={groupSx}>
        <Typography component="span" sx={labelSx}>
          category
        </Typography>
        <Chip
          label="all categories"
          onClick={() => onCategoryChange('all')}
          variant={selectedCategory === 'all' ? 'filled' : 'outlined'}
          clickable
          sx={selectedCategory === 'all' ? activeChipSx : idleChipSx}
        />
        {categories.filter((category) => category.slug !== 'all').map((category) => (
          <Chip
            key={category.slug}
            label={category.name.toLowerCase()}
            onClick={() => onCategoryChange(category.slug)}
            variant={selectedCategory === category.slug ? 'filled' : 'outlined'}
            clickable
            sx={selectedCategory === category.slug ? activeChipSx : idleChipSx}
          />
        ))}
      </Box>

      <Box sx={groupSx} role="radiogroup" aria-label="profession">
        <Typography component="span" sx={labelSx} id="filter-profession">
          for
        </Typography>
        <RadioChips
          name="profession"
          options={professions}
          selected={selectedProfession}
          onSelect={onProfessionChange}
        />
      </Box>

      <Box sx={groupSx} role="radiogroup" aria-label="difficulty level">
        <Typography component="span" sx={labelSx} id="filter-level">
          level
        </Typography>
        <RadioChips
          name="level"
          options={difficulties}
          selected={selectedDifficulty}
          onSelect={onDifficultyChange}
        />
      </Box>
    </Box>
  );
}
