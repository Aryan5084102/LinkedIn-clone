import { Box, Container,  Grid } from '@mui/material';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import Feed from '@/components/Feed';
import Widgets from '@/components/Widgets';

export default function Home() {
  return (
    <Box>
      <Navbar />
      <Container maxWidth="lg" sx={{ mt: 3 }}>
        <Grid container spacing={3}>
          
          <Grid size={{ xs: 12, md: 3 }}>
            <Sidebar />
          </Grid>
          
          <Grid size={{ xs: 12, md: 6 }}>
            <Feed />
          </Grid>
          
          <Grid size={{ xs: 12, md: 3 }}>
            <Widgets />
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}