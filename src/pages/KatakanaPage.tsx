import React, { useEffect } from 'react';
import { KanaModuleView } from '../components/KanaModuleView';
import {
  KATAKANA_BASIC,
  KATAKANA_DAKUTEN,
  KATAKANA_SOUND_RULES,
  KATAKANA_YOUON,
} from '../data/katakana';
import { useApp } from '../context/AppContext';

export const KatakanaPage: React.FC = () => {
  const { setLastVisited } = useApp();

  useEffect(() => {
    setLastVisited('/katakana', 'Modul Katakana');
  }, [setLastVisited]);

  return (
    <KanaModuleView
      script="katakana"
      title="Modul Katakana"
      japaneseTitle="カタカナ"
      lead="Aksara bersudut tajam untuk kata serapan asing (コーヒー, コンピューター, スマートフォン), nama negara, dan istilah modern. Kuasai tanda vokal panjang ー serta perbedaan シ/ツ dan ソ/ン."
      basic={KATAKANA_BASIC}
      dakuten={KATAKANA_DAKUTEN}
      youon={KATAKANA_YOUON}
      soundRules={KATAKANA_SOUND_RULES}
    />
  );
};
