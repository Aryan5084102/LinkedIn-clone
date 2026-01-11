import { Paper, Typography, List, ListItem, ListItemText } from '@mui/material';

export default function Widgets() {
  return (
    <Paper sx={{ p: 2 }} variant="outlined">
      <Typography variant="subtitle1" fontWeight="bold">LinkedIn News</Typography>
      <List dense>
        <ListItem disablePadding>
          <ListItemText primary="Next.js 15 Released" secondary="2d ago • 10,432 readers" />
        </ListItem>
      </List>
    </Paper>
  );
}