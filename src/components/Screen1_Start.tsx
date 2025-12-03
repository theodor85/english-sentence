import { Box, Button } from '@mui/material';

interface Screen1Props {
  onStart: () => void;
}

export default function Screen1_Start({ onStart }: Screen1Props) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5'
      }}
    >
      <Button
        variant="contained"
        size="large"
        onClick={onStart}
        sx={{
          fontSize: '2rem',
          padding: '20px 60px',
          textTransform: 'none'
        }}
      >
        Start
      </Button>
    </Box>
  );
}
