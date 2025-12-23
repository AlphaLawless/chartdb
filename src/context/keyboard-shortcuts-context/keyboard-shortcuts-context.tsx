import { createContext } from 'react';

export type KeyboardShortcutsContext = Record<string, never>;

export const keyboardShortcutsContext = createContext<KeyboardShortcutsContext>(
  {}
);
