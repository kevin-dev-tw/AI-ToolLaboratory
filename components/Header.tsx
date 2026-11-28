'use client';

import { useState, useEffect } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import SearchBar from './SearchBar';

interface HeaderProps {
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  showSearch?: boolean;
}

const navLinks = [
  { href: '/', label: 'home' },
  { href: '/news', label: 'news' },
  { href: '/about', label: 'about' },
  { href: '/support', label: 'support' },
  { href: '/privacy', label: 'privacy' },
  { href: '/terms', label: 'terms' },
  { href: '/contact', label: 'contact' },
];

export default function Header({ searchQuery = '', onSearchChange, showSearch = true }: HeaderProps) {
  const navButtonSx = (href: string) => ({
    fontSize: '0.9rem',
    px: 1.5,
    minHeight: 44,
    color: pathname === href ? 'primary.main' : 'text.secondary',
    '&:hover': {
      backgroundColor: 'primary.main',
      color: 'primary.contrastText',
    },
  });
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  const handleSearchChange = (value: string) => {
    if (onSearchChange) {
      onSearchChange(value);
    }
  };

  const handleMobileSearchToggle = () => {
    setMobileSearchOpen(!mobileSearchOpen);
    if (!mobileSearchOpen && !isHomePage) {
      router.push('/');
    }
  };

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // MUI's scroll lock sets body overflow, which propagates to the viewport and resets
  // scroll position. Lock the real scroller (documentElement) instead — it keeps scrollTop.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const el = document.documentElement;
    el.style.overflow = 'hidden';
    return () => { el.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const handleMenuItemClick = (e: React.MouseEvent<HTMLElement>) => {
    setMobileMenuOpen(false);
    if (e.currentTarget.getAttribute('href') === '/' && isHomePage) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHomePage) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <AppBar position="sticky">
      <Container maxWidth={false} disableGutters>
        <Toolbar disableGutters sx={{ py: { xs: 1, sm: 0.5 }, px: { xs: 2, sm: 3, md: 4 }, display: 'flex', alignItems: 'center', gap: 2 }}>
          <IconButton
            color="inherit"
            aria-label="open menu"
            edge="start"
            onClick={handleMobileMenuToggle}
            sx={{ mr: { xs: 0, sm: 1 }, display: { xs: mobileSearchOpen ? 'none' : 'flex', lg: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexGrow: { xs: 1, lg: 0 } }}>
            <Link href="/" onClick={handleLogoClick} aria-label="CURIUSAI home" style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}>
              <Typography
                component="span"
                noWrap
                sx={{
                  fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
                  fontWeight: 500,
                  letterSpacing: 'var(--tracking-display)',
                  textTransform: 'lowercase',
                  color: 'text.primary',
                  fontSize: { xs: '1.15rem', md: '1.3rem' },
                  display: { xs: mobileSearchOpen ? 'none' : 'block', md: 'block' },
                }}
              >
                curiusai
              </Typography>
            </Link>

            {showSearch && (
              <Box sx={{
                display: { xs: 'none', md: 'block' },
                width: { md: '35%', lg: '30%' },
                maxWidth: 400,
                minWidth: 280
              }}>
                <SearchBar
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
              </Box>
            )}
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          {/* Quick Links - Desktop */}
          <Box sx={{ display: { xs: 'none', lg: 'flex' }, gap: 0.5 }}>
            {[
              <Button key="home" component={Link} href="/" color="inherit" onClick={handleLogoClick} sx={navButtonSx('/')}>home</Button>,
              <Button key="news" component={Link} href="/news" color="inherit" sx={navButtonSx('/news')}>news</Button>,
              <Button key="about" component={Link} href="/about" color="inherit" sx={navButtonSx('/about')}>about</Button>,
              <Button key="support" component={Link} href="/support" color="inherit" sx={navButtonSx('/support')}>support</Button>,
              <Button key="privacy" component={Link} href="/privacy" color="inherit" sx={navButtonSx('/privacy')}>privacy</Button>,
              <Button key="terms" component={Link} href="/terms" color="inherit" sx={navButtonSx('/terms')}>terms</Button>,
              <Button key="contact" component={Link} href="/contact" color="inherit" sx={navButtonSx('/contact')}>contact</Button>,
            ]}
          </Box>

          {showSearch && (
            <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', width: mobileSearchOpen ? '100%' : 'auto' }}>
              {mobileSearchOpen ? (
                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', gap: 1 }}>
                  <SearchBar
                    value={searchQuery}
                    onChange={handleSearchChange}
                  />
                  <IconButton
                    onClick={handleMobileSearchToggle}
                    aria-label="close search"
                    sx={{ color: 'text.primary' }}
                  >
                    <CloseIcon />
                  </IconButton>
                </Box>
              ) : (
                <IconButton
                  onClick={handleMobileSearchToggle}
                  aria-label="open search"
                  sx={{ color: 'text.primary' }}
                >
                  <SearchIcon />
                </IconButton>
              )}
            </Box>
          )}
        </Toolbar>
      </Container>

      <Drawer
        anchor="left"
        open={mobileMenuOpen}
        onClose={handleMobileMenuToggle}
        disableScrollLock
        disableAutoFocus
        PaperProps={{
          sx: {
            width: 250,
          }
        }}
        sx={{
          display: { xs: 'block', lg: 'none' },
        }}
      >
        <Box sx={{ pt: 2, pb: 1, px: 2 }}>
          <Typography
            sx={{
              fontFamily: 'var(--font-outfit), "Outfit", sans-serif',
              fontWeight: 500,
              textTransform: 'lowercase',
              color: 'text.secondary',
              fontSize: '0.9rem',
            }}
          >
            menu
          </Typography>
        </Box>
        <Divider />
        <List>
          {navLinks.map((link) => (
            <ListItem key={link.href} disablePadding>
              <ListItemButton
                component={Link}
                href={link.href}
                onClick={handleMenuItemClick}
              >
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{
                    sx: { textTransform: 'lowercase', fontFamily: 'var(--font-outfit), "Outfit", sans-serif', fontWeight: 500 },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
}
