'use client';

import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  darkMode?: boolean;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
      <SearchIcon
        sx={{
          position: 'absolute',
          left: 16,
          zIndex: 1,
          color: 'text.secondary',
          fontSize: 20,
          pointerEvents: 'none',
        }}
      />
      <TextField
        fullWidth
        size="small"
        placeholder="search ai tools…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        sx={{
          '& .MuiOutlinedInput-input': {
            fontSize: '0.9rem',
            py: 1,
            pl: '44px',
            '&::placeholder': { color: 'text.secondary', opacity: 1 },
          },
        }}
      />
    </Box>
  );
}
