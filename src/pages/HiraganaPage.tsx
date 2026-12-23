import React, { useEffect } from 'react';
import { KanaModuleView } from '../components/KanaModuleView';
import {
  HIRAGANA_BASIC,
  HIRAGANA_DAKUTEN,
  HIRAGANA_SOUND_RULES,
  HIRAGANA_YOUON,
} from '../data/hiragana';
import { useApp } from '../context/AppContext';

export const HiraganaPage: React.FC = () => {
  const { setLastVisited } = useApp();

  useEffect(() => {
    setLastVisited('/hiragana', 'Modul Hiragana');
  }, [setLastVisited]);

  return (
    <KanaModuleView
      script="hiragana"
      title="Modul Hiragana"
      japaneseTitle="ひらがな"
      lead="Aksara fonetik utama bahasa Jepang untuk kata asli, partikel, dan akhiran tata bahasa. Mulai dari 46 karakter dasar, lalu lanjutkan ke dakuten, youon, aturan bunyi, dan 10 mode latihan."
      basic={HIRAGANA_BASIC}
      dakuten={HIRAGANA_DAKUTEN}
      youon={HIRAGANA_YOUON}
      soundRules={HIRAGANA_SOUND_RULES}
    />
  );
};
