import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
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

export default function PrivacyPolicy() {
  return (
    <>
      <Header showSearch={false} />
      <Container maxWidth={false} disableGutters sx={{ maxWidth: 'var(--container)', mx: 'auto', px: 'var(--gutter)', py: { xs: 4, md: 8 } }}>
        <Box sx={{ maxWidth: '65ch' }}>
          <Typography variant="h1" component="h1" sx={{ fontSize: { xs: '2.5rem', md: '3.75rem' }, mb: 1 }}>
            privacy policy
          </Typography>

          <Typography variant="body2" sx={{ mb: 4, color: 'text.secondary' }}>
            Last Updated: January 2025
          </Typography>

          <Typography sx={sectionHead} component="h2">
            1. information we collect
          </Typography>

          <Typography variant="body1" paragraph>
            <strong>CURIUSAI does not collect personal information from users.</strong> Since our website does not require registration or login, we do not collect or store any personal data such as names, email addresses, or other identifiable information.
          </Typography>

          <Typography variant="body1" paragraph>
            The only information we may collect is:
          </Typography>

          <Box component="ul" sx={{ pl: 3, mb: 2, listStyleType: 'disc' }}>
            <Typography component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
              Anonymous usage data and analytics through Google Analytics
            </Typography>
            <Typography component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
              IP addresses and browser information for security and analytics purposes
            </Typography>
            <Typography component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
              Cookies for website functionality and advertising (Google AdSense)
            </Typography>
          </Box>

          <Typography variant="body1" paragraph>
            <strong>No user accounts, no personal data collection, no registration required.</strong>
          </Typography>

          <Typography sx={sectionHead} component="h2">
            2. how we use information
          </Typography>

          <Typography variant="body1" paragraph>
            Since we don’t collect personal information, we use the limited anonymous data we collect for:
          </Typography>

          <Box component="ul" sx={{ pl: 3, mb: 2, listStyleType: 'disc' }}>
            <Typography component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
              To improve our website and user experience
            </Typography>
            <Typography component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
              To analyze website traffic and usage patterns
            </Typography>
            <Typography component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
              To display relevant advertisements through Google AdSense
            </Typography>
            <Typography component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
              To ensure website security and prevent abuse
            </Typography>
          </Box>

          <Typography sx={sectionHead} component="h2">
            3. third-party services
          </Typography>

          <Typography variant="body1" paragraph>
            Our website uses the following third-party services:
          </Typography>

          <Box component="ul" sx={{ pl: 3, mb: 2, listStyleType: 'disc' }}>
            <Typography component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
              <strong>Google AdSense:</strong> For displaying advertisements
            </Typography>
            <Typography component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
              <strong>Google Analytics:</strong> For website analytics
            </Typography>
          </Box>

          <Typography sx={sectionHead} component="h2">
            4. cookies
          </Typography>

          <Typography variant="body1" paragraph>
            We use cookies to enhance your browsing experience. You can control cookie settings through your browser preferences.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            5. data retention
          </Typography>

          <Typography variant="body1" paragraph>
            We retain collected data for as long as necessary to fulfill the purposes outlined in this privacy policy.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            6. your rights
          </Typography>

          <Typography variant="body1" paragraph>
            Since we don’t collect personal information, you don’t need to worry about:
          </Typography>

          <Box component="ul" sx={{ pl: 3, mb: 2, listStyleType: 'disc' }}>
            <Typography component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
              <strong>No personal data to access:</strong> we don’t store any of your personal information
            </Typography>
            <Typography component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
              <strong>No data to delete:</strong> since we don’t collect personal data, there’s nothing to delete
            </Typography>
            <Typography component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
              <strong>No accounts to manage:</strong> our website requires no registration or login
            </Typography>
            <Typography component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
              <strong>Cookie control:</strong> you can control cookies through your browser settings
            </Typography>
          </Box>

          <Typography sx={sectionHead} component="h2">
            7. security
          </Typography>

          <Typography variant="body1" paragraph>
            While we don’t collect personal information, we still implement appropriate security measures to protect our website and ensure safe browsing for all visitors.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            8. children’s privacy
          </Typography>

          <Typography variant="body1" paragraph>
            Our website is suitable for all ages. Since we don’t collect personal information from any users, including children, there are no privacy concerns for underage visitors.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            9. changes to this policy
          </Typography>

          <Typography variant="body1" paragraph>
            We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            10. contact us
          </Typography>

          <Typography variant="body1" paragraph>
            If you have any questions about this privacy policy, please contact us at tyouxipindao@gmail.com.
          </Typography>

          <Divider sx={{ my: 4 }} />

          <Typography variant="body2" color="text.secondary" sx={{ mt: 4 }}>
            This privacy policy is effective as of {new Date().toLocaleDateString()}.
          </Typography>
        </Box>
      </Container>
    </>
  );
}
