import { useCallback, useEffect, useState } from 'react';
import { api } from './api';
import type { CategoryRow, ImpactCard, View } from './types';
import { PhoneFrame } from './components/PhoneFrame';
import { BottomTabs } from './components/BottomTabs';
import { ChatsList } from './screens/ChatsList';
import { Thread } from './screens/Thread';
import { Impact } from './screens/Impact';

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [view, setView] = useState<View>('list');
  const [activeCat, setActiveCat] = useState('observation');
  const [rows, setRows] = useState<CategoryRow[]>([]);
  const [impact, setImpact] = useState<ImpactCard[]>([]);

  const loadCategories = useCallback(() => {
    api.categories().then(setRows).catch(() => {});
  }, []);

  useEffect(() => {
    loadCategories();
    api.impact().then(setImpact).catch(() => {});
  }, [loadCategories]);

  const openThread = (cat: string) => {
    setActiveCat(cat);
    setView('thread');
  };

  const goHome = () => {
    loadCategories(); // refresh previews/ticks after any sends
    setView('list');
  };

  const showTabs = view === 'list' || view === 'impact';

  return (
    <PhoneFrame theme={theme} onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>
      {view === 'list' && (
        <ChatsList rows={rows} onOpen={openThread} onCompose={() => openThread('observation')} />
      )}
      {view === 'thread' && <Thread cat={activeCat} onBack={goHome} />}
      {view === 'impact' && <Impact cards={impact} />}

      {showTabs && (
        <BottomTabs view={view} onChats={goHome} onImpact={() => setView('impact')} />
      )}
    </PhoneFrame>
  );
}
