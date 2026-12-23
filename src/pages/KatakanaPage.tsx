import React, { useEffect } from 'react';
import { KanaModuleView } from '../components/KanaModuleView';
import {
  KATAKANA_BASIC,
  KATAKANA_DAKUTEN_ONLY,
  KATAKANA_HANDAKUTEN,
  KATAKANA_SOUND_RULES,
  KATAKANA_SPECIAL,
  KATAKANA_VOICED_YOUON,
  KATAKANA_YOUON_BASIC,
} from '../data/katakana';
import { useApp } from '../context/AppContext';

export const KatakanaPage: React.FC = () => {
  const { setLastVisited } = useApp();

  useEffect(() => {
    setLastVisited('/katakana', 'Modul Katakana Lengkap');
  }, [setLastVisited]);

  return (
    <KanaModuleView
      script="katakana"
      title="Modul Katakana"
      japaneseTitle="カタカナ"
      lead="Sistem pembelajaran Katakana lengkap: 46 karakter dasar, 20 dakuten (゛), 5 handakuten (゜), 21 yōon dasar, 12+3 voiced yōon, 15 kombinasi bunyi serapan (ファ–ヴォ) & ヴ, 9 pelajaran bertahap, dan 12 mode kuis."
      basic={KATAKANA_BASIC}
      dakutenOnly={KATAKANA_DAKUTEN_ONLY}
      handakuten={KATAKANA_HANDAKUTEN}
      youonBasic={KATAKANA_YOUON_BASIC}
      voicedYouon={KATAKANA_VOICED_YOUON}
      special={KATAKANA_SPECIAL}
      soundRules={KATAKANA_SOUND_RULES}
    />
  );
};
