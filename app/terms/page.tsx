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

export default function TermsOfService() {
  return (
    <>
      <Header showSearch={false} />
      <Container maxWidth={false} disableGutters sx={{ maxWidth: 'var(--container)', mx: 'auto', px: 'var(--gutter)', py: { xs: 4, md: 8 } }}>
        <Box sx={{ maxWidth: '65ch' }}>
          <Typography variant="h1" component="h1" sx={{ fontSize: { xs: '2.5rem', md: '3.75rem' }, mb: 1 }}>
            terms of service
          </Typography>

          <Typography variant="body1" paragraph color="text.secondary">
            Last updated: {new Date().toLocaleDateString()}
          </Typography>

          <Typography sx={sectionHead} component="h2">
            1. acceptance of terms
          </Typography>

          <Typography variant="body1" paragraph>
            Welcome to CURIUSAI. By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            2. use license
          </Typography>

          <Typography variant="body1" paragraph>
            Permission is granted to temporarily access the materials (information or software) on CURIUSAI for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            3. disclaimer
          </Typography>

          <Typography variant="body1" paragraph>
            The materials on CURIUSAI are provided on an 'as is' basis. CURIUSAI makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            4. limitations
          </Typography>

          <Typography variant="body1" paragraph>
            In no event shall CURIUSAI or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on CURIUSAI.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            5. accuracy of materials
          </Typography>

          <Typography variant="body1" paragraph>
            The materials appearing on CURIUSAI could include technical, typographical, or photographic errors. CURIUSAI does not warrant that any of the materials on its website are accurate, complete, or current.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            6. links
          </Typography>

          <Typography variant="body1" paragraph>
            CURIUSAI has not reviewed all of the sites linked to our website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by CURIUSAI of the site.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            7. user conduct
          </Typography>

          <Typography variant="body1" paragraph>
            You agree not to:
          </Typography>

          <Box component="ul" sx={{ pl: 3, mb: 2, listStyleType: 'disc' }}>
            <Typography component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
              Use the website for any unlawful purpose
            </Typography>
            <Typography component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
              Attempt to gain unauthorized access to our systems
            </Typography>
            <Typography component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
              Interfere with or disrupt the website or servers
            </Typography>
            <Typography component="li" variant="body1" sx={{ mb: 1, display: 'list-item' }}>
              Post or transmit harmful or offensive content
            </Typography>
          </Box>

          <Typography sx={sectionHead} component="h2">
            8. intellectual property
          </Typography>

          <Typography variant="body1" paragraph>
            All content on CURIUSAI, including but not limited to text, graphics, logos, and images, is the property of CURIUSAI or its content suppliers and is protected by intellectual property laws.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            9. privacy
          </Typography>

          <Typography variant="body1" paragraph>
            Your use of CURIUSAI is also governed by our Privacy Policy, which can be found in the footer of our website.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            10. modifications
          </Typography>

          <Typography variant="body1" paragraph>
            CURIUSAI may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            11. governing law
          </Typography>

          <Typography variant="body1" paragraph>
            These terms and conditions are governed by and construed in accordance with the laws of Taiwan and you irrevocably submit to the exclusive jurisdiction of the courts in that state or location.
          </Typography>

          <Typography sx={sectionHead} component="h2">
            12. contact information
          </Typography>

          <Typography variant="body1" paragraph>
            If you have any questions about these Terms of Service, please contact us at tyouxipindao@gmail.com.
          </Typography>

          <Divider sx={{ my: 4 }} />

          <Typography variant="body2" color="text.secondary" sx={{ mt: 4 }}>
            These terms of service are effective as of {new Date().toLocaleDateString()}.
          </Typography>
        </Box>
      </Container>
    </>
  );
}
