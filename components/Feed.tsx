import { Paper, TextField, Stack, Avatar, Typography, Box, Divider, Button, InputBase } from '@mui/material';

export default function Feed() {
  return (
    <Stack spacing={2}>
      <Paper sx={{ p: 2 }} variant="outlined">
        <Stack direction="row" spacing={2}>
          <Avatar
          src="https://cdn.britannica.com/48/252748-050-C514EFDB/Virat-Kohli-India-celebrates-50th-century-Cricket-November-15-2023.jpg" 
          sx={{
            width: 48,
            height: 48,
            margin: 'auto',
            border: '2px solid white', 
            mb: 1,
          }}
        />
          <Box sx={{flexGrow: 2, display: 'flex', alignItems: 'center', bgcolor: '#ffffff', border: 1, borderColor: '#d8d8d8', px: 2,  borderRadius: 20 }}>
            <InputBase placeholder="Start a post" sx={{ ml: 1, fontSize: '0.875rem',  }} />
          </Box>
        </Stack>
      </Paper>

      <Paper sx={{ p: 2 }} variant="outlined">
        <Stack direction="row" spacing={2} mb={2}>
          <Avatar
          src="https://cdn.britannica.com/48/252748-050-C514EFDB/Virat-Kohli-India-celebrates-50th-century-Cricket-November-15-2023.jpg" 
          sx={{
            width: 56,
            height: 56,
            margin: 'auto',
            border: '2px solid white', 
            mb: 1,
          }}
        />
          <Box>
            <Typography variant="subtitle2">Virat Kohli</Typography>
            <Typography variant="caption" color="text.secondary">Sponsored</Typography>
          </Box>
        </Stack>
        <Typography variant="body1">Lets collaborate with you.</Typography>
        <Divider sx={{ my: 2 }} />
        <Button color="inherit">Like</Button>
        <Button color="inherit">Comment</Button>
      </Paper>
    </Stack>
  );
}