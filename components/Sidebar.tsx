import { Paper, Avatar, Typography, Divider, Box } from '@mui/material';

export default function Sidebar() {
  return (
    <Paper variant="outlined">
      <Box sx={{ p: 2, textAlign: 'center' }}>
        <Avatar
          src="https://cdn.britannica.com/48/252748-050-C514EFDB/Virat-Kohli-India-celebrates-50th-century-Cricket-November-15-2023.jpg" 
          sx={{
            width: 72,
            height: 72,
            margin: 'auto',
            border: '2px solid white', 
            mb: 1,
          }}
        />
        <Typography variant="subtitle1" fontWeight="bold">Virat Kohli</Typography>
        <Typography variant="body2" color="text.secondary">Indian Cricketer</Typography>
      </Box>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Typography variant="caption" color="text.secondary">Profile viewers: 420K</Typography>
      </Box>
    </Paper>
  );
}