import { SentencesData } from '../types';

export const sentencesData: SentencesData = {
  presentSimpleToBe: {
    narrative: [
      {
        rus: 'Ты очень добрый',
        blocks: [
          {
            part_of_speech: 'subject',
            text: 'you',
            position: 1
          },
          {
            part_of_speech: 'predicate',
            text: 'are',
            position: 2
          },
          {
            part_of_speech: 'others',
            text: 'very',
            position: 3
          },
          {
            part_of_speech: 'others',
            text: 'kind',
            position: 4
          }
        ]
      },
      {
        rus: 'Он учитель',
        blocks: [
          {
            part_of_speech: 'subject',
            text: 'he',
            position: 1
          },
          {
            part_of_speech: 'predicate',
            text: 'is',
            position: 2
          },
          {
            part_of_speech: 'others',
            text: 'a teacher',
            position: 3
          }
        ]
      },
      {
        rus: 'Мы счастливы',
        blocks: [
          {
            part_of_speech: 'subject',
            text: 'we',
            position: 1
          },
          {
            part_of_speech: 'predicate',
            text: 'are',
            position: 2
          },
          {
            part_of_speech: 'others',
            text: 'happy',
            position: 3
          }
        ]
      }
    ],
    question: [
      {
        rus: 'Ты дома?',
        blocks: [
          {
            part_of_speech: 'subject',
            text: 'you',
            position: 2
          },
          {
            part_of_speech: 'predicate',
            text: 'are',
            position: 1
          },
          {
            part_of_speech: 'others',
            text: 'at home?',
            position: 3
          }
        ]
      },
      {
        rus: 'Где ты?',
        blocks: [
          {
            part_of_speech: 'subject',
            text: 'you',
            position: 3
          },
          {
            part_of_speech: 'predicate',
            text: 'are',
            position: 2
          },
          {
            part_of_speech: 'question_word',
            text: 'where',
            position: 1
          }
        ]
      },
      {
        rus: 'Она занята?',
        blocks: [
          {
            part_of_speech: 'subject',
            text: 'she',
            position: 2
          },
          {
            part_of_speech: 'predicate',
            text: 'is',
            position: 1
          },
          {
            part_of_speech: 'others',
            text: 'busy?',
            position: 3
          }
        ]
      }
    ],
    negative: [
      {
        rus: 'Я не устал',
        blocks: [
          {
            part_of_speech: 'subject',
            text: 'I',
            position: 1
          },
          {
            part_of_speech: 'predicate',
            text: 'am',
            position: 2
          },
          {
            part_of_speech: 'negative_word',
            text: 'not',
            position: 3
          },
          {
            part_of_speech: 'others',
            text: 'tired',
            position: 4
          }
        ]
      },
      {
        rus: 'Они не студенты',
        blocks: [
          {
            part_of_speech: 'subject',
            text: 'they',
            position: 1
          },
          {
            part_of_speech: 'predicate',
            text: 'are',
            position: 2
          },
          {
            part_of_speech: 'negative_word',
            text: 'not',
            position: 3
          },
          {
            part_of_speech: 'others',
            text: 'students',
            position: 4
          }
        ]
      },
      {
        rus: 'Она не занята',
        blocks: [
          {
            part_of_speech: 'subject',
            text: 'she',
            position: 1
          },
          {
            part_of_speech: 'predicate',
            text: 'is',
            position: 2
          },
          {
            part_of_speech: 'negative_word',
            text: 'not',
            position: 3
          },
          {
            part_of_speech: 'others',
            text: 'busy',
            position: 4
          }
        ]
      }
    ]
  }
};

export const categoryLabels: { [key: string]: string } = {
  presentSimpleToBe: 'Present Simple To Be'
};
