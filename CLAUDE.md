# Project Rules

## MCP Tools

- Always use Context7 MCP to fetch up-to-date documentation before implementing features
- When working with any library or framework, first query Context7 for current docs

## Using Node.js

Before running any node/npm commands, first run:
```
export PATH="$HOME/.local/share/nvm/v22.19.0/bin/:$PATH"
```

## Project Overview

This is a React/TypeScript SPA for learning English sentence structure (A1-A2 level).

### Key Technologies
- React 18 with TypeScript
- Material UI for components
- react-beautiful-dnd for drag-and-drop
- Vite as bundler (port 3000)

### Data Structure
- Sentences are stored in `src/data/sentences.ts`
- Currently supports: Present Simple To Be (narrative, question, negative)
- Each sentence has blocks with `part_of_speech`, `text`, and `position` properties

### Color Coding
- subject: pink (#ffb3ba)
- predicate: green (#baffc9)
- negative_word: blue (#bae1ff)
- question_word: light yellow (#ffffba)
- others: yellow (#fff4ba)
