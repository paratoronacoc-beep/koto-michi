import React, { useEffect } from 'react';
import { KanaModuleView } from '../components/KanaModuleView';
import {
  HIRAGANA_BASIC,
  HIRAGANA_DAKUTEN_ONLY,
  HIRAGANA_HANDAKUTEN,
  HIRAGANA_SOUND_RULES,
  HIRAGANA_SPECIAL,
  HIRAGANA_VOICED_YOUON,
  HIRAGANA_YOUON_BASIC,
} from '../data/hiragana';
import { useApp } from '../context/AppContext';

export const HiraganaPage: React.FC = () => {
  const { setLastVisited } = useApp();

  useEffect(() => {
    setLastVisited('/hiragana', 'Modul Hiragana Lengkap');
  }, [setLastVisited]);

  return (
    <KanaModuleView
      script="hiragana"
      title="Modul Hiragana"
      japaneseTitle="ひらがな"
      lead="Sistem pembelajaran Hiragana lengkap: 46 karakter dasar, 20 dakuten (゛), 5 handakuten (゜), 21 yōon dasar, 12+3 voiced yōon, aturan bunyi khusus (ぢ/づ, っ, vokal panjang), 9 pelajaran bertahap, dan 12 mode kuis."
      basic={HIRAGANA_BASIC}
      dakutenOnly={HIRAGANA_DAKUTEN_ONLY}
      handakuten={HIRAGANA_HANDAKUTEN}
      youonBasic={HIRAGANA_YOUON_BASIC}
      voicedYouon={HIRAGANA_VOICED_YOUON}
      special={HIRAGANA_SPECIAL}
      soundRules={HIRAGANA_SOUND_RULES}
    />
  );
};
