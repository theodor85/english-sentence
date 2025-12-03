import { useState, useEffect } from 'react';
import { Box, Typography, Paper } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Sentence, SelectedTypes, Block } from '../types';
import { sentencesData } from '../data/sentences';

interface Screen3Props {
  selectedTypes: SelectedTypes[];
  onComplete: () => void;
}

interface ExerciseSentence extends Sentence {
  category: string;
  type: string;
}

const getColorForPartOfSpeech = (partOfSpeech: string): string => {
  const colors: { [key: string]: string } = {
    subject: '#ffb3ba',       // розовый
    predicate: '#baffc9',     // зелёный
    negative_word: '#bae1ff', // голубой
    question_word: '#ffffba', // светло-жёлтый
    others: '#fff4ba'         // жёлтый
  };
  return colors[partOfSpeech] || '#e0e0e0';
};

export default function Screen3_Exercise({ selectedTypes, onComplete }: Screen3Props) {
  const [allSentences, setAllSentences] = useState<ExerciseSentence[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shuffledBlocks, setShuffledBlocks] = useState<Block[]>([]);
  const [slots, setSlots] = useState<(Block | null)[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    // Подготовка списка предложений
    const sentences: ExerciseSentence[] = [];
    selectedTypes.forEach(({ category, types }) => {
      types.forEach((type) => {
        const categorySentences = sentencesData[category][type];
        const selected = categorySentences.slice(0, 3); // берём по 3 предложения
        selected.forEach((sentence) => {
          sentences.push({ ...sentence, category, type });
        });
      });
    });
    setAllSentences(sentences);
    if (sentences.length > 0) {
      loadSentence(sentences[0]);
    }
  }, [selectedTypes]);

  const loadSentence = (sentence: ExerciseSentence) => {
    // Перемешиваем блоки
    const shuffled = [...sentence.blocks].sort(() => Math.random() - 0.5);
    setShuffledBlocks(shuffled);
    setSlots(new Array(sentence.blocks.length).fill(null));
    setShowSuccess(false);
  };

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const { source, destination } = result;

    // Перетаскивание из shuffledBlocks в slots
    if (source.droppableId === 'blocks' && destination.droppableId === 'slots') {
      const newShuffledBlocks = [...shuffledBlocks];
      const [movedBlock] = newShuffledBlocks.splice(source.index, 1);

      const newSlots = [...slots];
      // Если слот уже занят, возвращаем блок обратно
      if (newSlots[destination.index]) {
        newShuffledBlocks.push(newSlots[destination.index]!);
      }
      newSlots[destination.index] = movedBlock;

      setShuffledBlocks(newShuffledBlocks);
      setSlots(newSlots);
      checkAnswer(newSlots);
    }
    // Перетаскивание из slots обратно в blocks
    else if (source.droppableId === 'slots' && destination.droppableId === 'blocks') {
      const newSlots = [...slots];
      const [movedBlock] = newSlots.splice(source.index, 1, null);

      if (movedBlock) {
        const newShuffledBlocks = [...shuffledBlocks];
        newShuffledBlocks.splice(destination.index, 0, movedBlock);
        setShuffledBlocks(newShuffledBlocks);
        setSlots(newSlots);
      }
    }
    // Перемещение внутри slots
    else if (source.droppableId === 'slots' && destination.droppableId === 'slots') {
      const newSlots = [...slots];
      const [movedBlock] = newSlots.splice(source.index, 1, null);

      if (movedBlock) {
        // Если целевой слот занят, меняем местами
        if (newSlots[destination.index]) {
          newSlots[source.index] = newSlots[destination.index];
        }
        newSlots[destination.index] = movedBlock;
        setSlots(newSlots);
        checkAnswer(newSlots);
      }
    }
    // Перемещение внутри blocks
    else if (source.droppableId === 'blocks' && destination.droppableId === 'blocks') {
      const newShuffledBlocks = [...shuffledBlocks];
      const [movedBlock] = newShuffledBlocks.splice(source.index, 1);
      newShuffledBlocks.splice(destination.index, 0, movedBlock);
      setShuffledBlocks(newShuffledBlocks);
    }
  };

  const checkAnswer = (currentSlots: (Block | null)[]) => {
    const currentSentence = allSentences[currentIndex];
    if (!currentSentence) return;

    // Проверяем, все ли слоты заполнены
    if (currentSlots.some((slot) => slot === null)) return;

    // Проверяем правильность порядка
    const isCorrect = currentSlots.every(
      (slot, index) => slot?.position === index + 1
    );

    if (isCorrect) {
      setShowSuccess(true);
      setTimeout(() => {
        if (currentIndex < allSentences.length - 1) {
          setCurrentIndex(currentIndex + 1);
          loadSentence(allSentences[currentIndex + 1]);
        } else {
          onComplete();
        }
      }, 1500);
    }
  };

  if (allSentences.length === 0) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <Typography variant="h5">Нет доступных предложений</Typography>
      </Box>
    );
  }

  const currentSentence = allSentences[currentIndex];

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        padding: 4,
        position: 'relative'
      }}
    >
      <Typography variant="h5" gutterBottom sx={{ mb: 4, fontWeight: 500 }}>
        {currentSentence.rus}
      </Typography>

      <DragDropContext onDragEnd={handleDragEnd}>
        {/* Область с перетаскиваемыми блоками */}
        <Droppable droppableId="blocks" direction="horizontal">
          {(provided) => (
            <Box
              ref={provided.innerRef}
              {...provided.droppableProps}
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 2,
                justifyContent: 'center',
                minHeight: 150,
                mb: 6,
                padding: 2,
                width: '100%',
                maxWidth: 600
              }}
            >
              {shuffledBlocks.map((block, index) => (
                <Draggable key={`block-${index}`} draggableId={`block-${index}`} index={index}>
                  {(provided, snapshot) => (
                    <Paper
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      sx={{
                        padding: '12px 20px',
                        backgroundColor: getColorForPartOfSpeech(block.part_of_speech),
                        border: '2px solid #333',
                        borderRadius: 2,
                        cursor: 'grab',
                        userSelect: 'none',
                        fontSize: '1.1rem',
                        fontWeight: 500,
                        opacity: snapshot.isDragging ? 0.7 : 1,
                        transform: snapshot.isDragging ? 'rotate(5deg)' : 'none'
                      }}
                    >
                      {block.text}
                    </Paper>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </Box>
          )}
        </Droppable>

        {/* Слоты для размещения */}
        <Droppable droppableId="slots" direction="horizontal">
          {(provided) => (
            <Box
              ref={provided.innerRef}
              {...provided.droppableProps}
              sx={{
                display: 'flex',
                gap: 2,
                justifyContent: 'center',
                flexWrap: 'wrap',
                maxWidth: 600
              }}
            >
              {slots.map((slot, index) => (
                <Box key={`slot-${index}`} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <Typography variant="body2" sx={{ mb: 1, color: '#999' }}>
                    {index + 1}
                  </Typography>
                  <Draggable draggableId={`slot-${index}`} index={index} isDragDisabled={!slot}>
                    {(provided) => (
                      <Paper
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        sx={{
                          width: 120,
                          height: 60,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: slot
                            ? getColorForPartOfSpeech(slot.part_of_speech)
                            : 'transparent',
                          border: '2px solid #333',
                          borderRadius: 2,
                          cursor: slot ? 'grab' : 'default',
                          fontSize: '1.1rem',
                          fontWeight: 500
                        }}
                      >
                        {slot?.text || ''}
                      </Paper>
                    )}
                  </Draggable>
                </Box>
              ))}
              {provided.placeholder}
            </Box>
          )}
        </Droppable>
      </DragDropContext>

      {/* Зелёная галочка при успехе */}
      {showSuccess && (
        <Box
          sx={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            animation: 'fadeIn 0.3s ease-in-out'
          }}
        >
          <CheckCircleIcon sx={{ fontSize: 120, color: '#4caf50' }} />
        </Box>
      )}

      {/* Индикатор прогресса */}
      <Typography variant="body2" sx={{ mt: 4, color: '#666' }}>
        {currentIndex + 1} / {allSentences.length}
      </Typography>
    </Box>
  );
}
