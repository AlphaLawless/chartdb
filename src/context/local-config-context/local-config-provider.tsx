import { useEffect, useState } from 'react';
import type { ScrollAction } from './local-config-context';
import { LocalConfigContext } from './local-config-context';
import type { Theme } from '../theme-context/theme-context';

const themeKey = 'theme';
const scrollActionKey = 'scroll_action';
const showCardinalityKey = 'show_cardinality';
const showFieldAttributesKey = 'show_field_attributes';
const githubRepoOpenedKey = 'github_repo_opened';
const starUsDialogLastOpenKey = 'star_us_dialog_last_open';
const showMiniMapOnCanvasKey = 'show_minimap_on_canvas';
const showDBViewsKey = 'show_db_views';

export const LocalConfigProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [theme, setTheme] = useState<Theme>(
    (localStorage.getItem(themeKey) as Theme) || 'system'
  );

  const [scrollAction, setScrollAction] = useState<ScrollAction>(
    (localStorage.getItem(scrollActionKey) as ScrollAction) || 'pan'
  );

  const [showDBViews, setShowDBViews] = useState<boolean>(
    (localStorage.getItem(showDBViewsKey) || 'false') === 'true'
  );

  const [showCardinality, setShowCardinality] = useState<boolean>(
    (localStorage.getItem(showCardinalityKey) || 'true') === 'true'
  );

  const [showFieldAttributes, setShowFieldAttributes] = useState<boolean>(
    (localStorage.getItem(showFieldAttributesKey) || 'true') === 'true'
  );

  const [githubRepoOpened, setGithubRepoOpened] = useState<boolean>(
    (localStorage.getItem(githubRepoOpenedKey) || 'false') === 'true'
  );

  const [starUsDialogLastOpen, setStarUsDialogLastOpen] = useState<number>(
    parseInt(localStorage.getItem(starUsDialogLastOpenKey) || '0')
  );

  const [showMiniMapOnCanvas, setShowMiniMapOnCanvas] = useState<boolean>(
    (localStorage.getItem(showMiniMapOnCanvasKey) || 'true') === 'true'
  );

  useEffect(() => {
    localStorage.setItem(
      starUsDialogLastOpenKey,
      starUsDialogLastOpen.toString()
    );
  }, [starUsDialogLastOpen]);

  useEffect(() => {
    localStorage.setItem(githubRepoOpenedKey, githubRepoOpened.toString());
  }, [githubRepoOpened]);

  useEffect(() => {
    localStorage.setItem(themeKey, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(scrollActionKey, scrollAction);
  }, [scrollAction]);

  useEffect(() => {
    localStorage.setItem(showDBViewsKey, showDBViews.toString());
  }, [showDBViews]);

  useEffect(() => {
    localStorage.setItem(showCardinalityKey, showCardinality.toString());
  }, [showCardinality]);

  useEffect(() => {
    localStorage.setItem(
      showMiniMapOnCanvasKey,
      showMiniMapOnCanvas.toString()
    );
  }, [showMiniMapOnCanvas]);

  return (
    <LocalConfigContext.Provider
      value={{
        theme,
        setTheme,
        scrollAction,
        setScrollAction,
        showDBViews,
        setShowDBViews,
        showCardinality,
        setShowCardinality,
        showFieldAttributes,
        setShowFieldAttributes,
        setGithubRepoOpened,
        githubRepoOpened,
        starUsDialogLastOpen,
        setStarUsDialogLastOpen,
        showMiniMapOnCanvas,
        setShowMiniMapOnCanvas,
      }}
    >
      {children}
    </LocalConfigContext.Provider>
  );
};
