import { AppBar, Toolbar, Typography, InputBase, Container, Box } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

export default function Navbar() {
  return (
    <AppBar position="sticky" color="inherit" elevation={1}>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <LinkedInIcon color="primary" fontSize="large" fontWeight="bold" sx={{ mr: 2,}}  />
          <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: '#ffffff', border: 1, borderColor: '#d8d8d8', px: 2, py: 0.5, borderRadius: 20 }}>
            <SearchIcon fontSize="small" color="action" />
            <InputBase placeholder="Search" sx={{ ml: 1, fontSize: '0.875rem' }} />
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}