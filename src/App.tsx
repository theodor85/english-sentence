import { useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import Screen1_Start from './components/Screen1_Start';
import Screen2_Selection from './components/Screen2_Selection';
import Screen3_Exercise from './components/Screen3_Exercise';
import { SelectedTypes } from './types';

type Screen = 'start' | 'selection' | 'exercise';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2'
    }
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif'
  }
});

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('start');
  const [selectedTypes, setSelectedTypes] = useState<SelectedTypes[]>([]);

  const handleStart = () => {
    setCurrentScreen('selection');
  };

  const handleBegin = (selected: SelectedTypes[]) => {
    setSelectedTypes(selected);
    setCurrentScreen('exercise');
  };

  const handleComplete = () => {
    setCurrentScreen('start');
    setSelectedTypes([]);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {currentScreen === 'start' && <Screen1_Start onStart={handleStart} />}
      {currentScreen === 'selection' && <Screen2_Selection onBegin={handleBegin} />}
      {currentScreen === 'exercise' && (
        <Screen3_Exercise selectedTypes={selectedTypes} onComplete={handleComplete} />
      )}
    </ThemeProvider>
  );
}

export default App;
