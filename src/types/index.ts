export type PartOfSpeech =
  | 'subject'
  | 'predicate'
  | 'others'
  | 'question_word'
  | 'negative_word';

export type SentenceType = 'narrative' | 'question' | 'negative';

export interface Block {
  part_of_speech: PartOfSpeech;
  text: string;
  position: number;
}

export interface Sentence {
  rus: string;
  blocks: Block[];
}

export interface SentenceCategory {
  narrative: Sentence[];
  question: Sentence[];
  negative: Sentence[];
}

export interface SentencesData {
  [key: string]: SentenceCategory;
}

export interface SelectedTypes {
  category: string;
  types: SentenceType[];
}
