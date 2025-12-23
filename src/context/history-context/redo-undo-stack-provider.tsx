import { useCallback, useState } from 'react';
import type { RedoUndoAction } from './redo-undo-action';
import type { RedoUndoStackContext } from './redo-undo-stack-context';
import { redoUndoStackContext } from './redo-undo-stack-context';

export const RedoUndoStackProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [undoStack, setUndoStack] = useState<RedoUndoAction[]>([]);
  const [redoStack, setRedoStack] = useState<RedoUndoAction[]>([]);

  const addRedoAction: RedoUndoStackContext['addRedoAction'] = useCallback(
    (action) => {
      setRedoStack((prev) => [...prev, action]);
    },
    [setRedoStack]
  );

  const addUndoAction: RedoUndoStackContext['addUndoAction'] = useCallback(
    (action) => {
      setUndoStack((prev) => [...prev, action]);
    },
    [setUndoStack]
  );

  const resetRedoStack: RedoUndoStackContext['resetRedoStack'] =
    useCallback(() => {
      setRedoStack([]);
    }, [setRedoStack]);

  const resetUndoStack: RedoUndoStackContext['resetUndoStack'] =
    useCallback(() => {
      setUndoStack([]);
    }, [setUndoStack]);

  const hasRedo = redoStack.length > 0;
  const hasUndo = undoStack.length > 0;

  return (
    <redoUndoStackContext.Provider
      value={{
        redoStack,
        undoStack,
        addRedoAction,
        addUndoAction,
        resetRedoStack,
        resetUndoStack,
        hasRedo,
        hasUndo,
      }}
    >
      {children}
    </redoUndoStackContext.Provider>
  );
};
