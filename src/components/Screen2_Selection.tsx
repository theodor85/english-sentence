import { useState } from 'react';
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
  Typography
} from '@mui/material';
import { sentencesData, categoryLabels } from '../data/sentences';
import { SentenceType, SelectedTypes } from '../types';

interface Screen2Props {
  onBegin: (selectedTypes: SelectedTypes[]) => void;
}

export default function Screen2_Selection({ onBegin }: Screen2Props) {
  const [selections, setSelections] = useState<{
    [key: string]: { [key in SentenceType]?: boolean };
  }>({});

  const categories = Object.keys(sentencesData);
  const types: SentenceType[] = ['narrative', 'question', 'negative'];
  const typeLabels = {
    narrative: 'Повествовательная',
    question: 'Вопросительная',
    negative: 'Отрицательная'
  };

  const handleToggle = (category: string, type: SentenceType) => {
    setSelections((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [type]: !prev[category]?.[type]
      }
    }));
  };

  const handleBegin = () => {
    const selected: SelectedTypes[] = [];

    Object.entries(selections).forEach(([category, categoryTypes]) => {
      const selectedTypesForCategory = Object.entries(categoryTypes)
        .filter(([, isSelected]) => isSelected)
        .map(([type]) => type as SentenceType);

      if (selectedTypesForCategory.length > 0) {
        selected.push({
          category,
          types: selectedTypesForCategory
        });
      }
    });

    if (selected.length > 0) {
      onBegin(selected);
    }
  };

  const hasSelections = Object.values(selections).some((categoryTypes) =>
    Object.values(categoryTypes).some((selected) => selected)
  );

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        padding: 4
      }}
    >
      <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
        Выберите типы предложений
      </Typography>

      <TableContainer component={Paper} sx={{ maxWidth: 800, mb: 4 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Время</TableCell>
              {types.map((type) => (
                <TableCell key={type} align="center">
                  {typeLabels[type]}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {categories.map((category) => (
              <TableRow key={category}>
                <TableCell component="th" scope="row">
                  {categoryLabels[category]}
                </TableCell>
                {types.map((type) => (
                  <TableCell key={type} align="center">
                    <Checkbox
                      checked={!!selections[category]?.[type]}
                      onChange={() => handleToggle(category, type)}
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Button
        variant="contained"
        size="large"
        onClick={handleBegin}
        disabled={!hasSelections}
        sx={{
          fontSize: '1.5rem',
          padding: '15px 50px',
          textTransform: 'none'
        }}
      >
        Начать
      </Button>
    </Box>
  );
}
