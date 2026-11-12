import React from 'react';
import { Grade5Illustration } from './Grade5Illustrations';
import { Grade6Illustration } from './Grade6Illustrations';
import { Grade7Illustration } from './Grade7Illustrations';
import { Grade8Illustration } from './Grade8Illustrations';
import { Sparkles } from 'lucide-react';

interface TopicIllustrationProps {
  topicId?: string;
  title?: string;
}

export const TopicIllustration: React.FC<TopicIllustrationProps> = ({ topicId = '', title = '' }) => {
  const cleanId = topicId.toLowerCase().trim();
  const cleanTitle = title.toLowerCase().trim();

  // 1. Grade 5 Routing
  if (cleanId.startsWith('5-') || cleanTitle.includes('5. sınıf') || cleanId.includes('5-u')) {
    return <Grade5Illustration topicId={cleanId} title={title} />;
  }

  // 2. Grade 6 Routing
  if (cleanId.startsWith('6-') || cleanTitle.includes('6. sınıf') || cleanId.includes('6-u')) {
    return <Grade6Illustration topicId={cleanId} title={title} />;
  }

  // 3. Grade 7 Routing
  if (cleanId.startsWith('7-') || cleanTitle.includes('7. sınıf') || cleanId.includes('7-u')) {
    return <Grade7Illustration topicId={cleanId} title={title} />;
  }

  // 4. Grade 8 Routing
  if (cleanId.startsWith('8-') || cleanTitle.includes('8. sınıf') || cleanId.includes('8-u')) {
    return <Grade8Illustration topicId={cleanId} title={title} />;
  }

  // Domain fallback routing
  if (/gunes|ay|dunya|yildiz|gezegen|tutulma/.test(cleanId + cleanTitle)) {
    return <Grade5Illustration topicId={cleanId} title={title} />;
  }
  if (/kuvvet|surat|bileske|dinamometre/.test(cleanId + cleanTitle)) {
    return <Grade6Illustration topicId={cleanId} title={title} />;
  }
  if (/sindirim|dolasim|solunum|bosaltim|mercek|isik-kiril/.test(cleanId + cleanTitle)) {
    return <Grade7Illustration topicId={cleanId} title={title} />;
  }
  if (/mevsim|dna|genetik|kalitim|basinc|periyodik|asit|baz|makine/.test(cleanId + cleanTitle)) {
    return <Grade8Illustration topicId={cleanId} title={title} />;
  }

  // General fallback
  return (
    <div className="w-full bg-[#e8f7f9] rounded-2xl p-6 text-stone-900 border-2 border-cyan-200 shadow-sm">
      <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-red-600" />
          <span className="font-serif font-bold text-red-600 text-lg">{title || "Hikmetli Fen Özgün Eğitim Modeli"}</span>
        </div>
        <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
          İlmi Mekanizma & Sanat
        </span>
      </div>
      <div className="p-4 bg-white rounded-xl border border-cyan-200 text-xs text-stone-900 leading-relaxed font-normal shadow-xs">
        Bu konuda sergilenen fiziksel kanunlar, moleküler yapılar ve sebep-sonuç bağları; kainattaki kusursuz nizamın, ince hendesenin ve her an devam eden ilahî idarenin birer şahididir.
      </div>
    </div>
  );
};
