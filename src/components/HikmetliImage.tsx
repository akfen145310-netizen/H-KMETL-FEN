import React, { useState } from 'react';
import { Sparkles, Image as ImageIcon } from 'lucide-react';
import { TopicIllustration } from './illustrations/TopicIllustration';

interface HikmetliImageProps {
  src?: string;
  alt?: string;
  title?: string;
  chapterId?: string;
}

export const HikmetliImage: React.FC<HikmetliImageProps> = ({ src, alt, title, chapterId }) => {
  const originalSrc = src || '';
  const displayAlt = alt || title || 'Konu Görseli';

  // Check if this is a topic illustration protocol or needs custom illustration
  const isTopicProtocol = originalSrc.startsWith('topic://') || !originalSrc || originalSrc.includes('fenbilim.net');
  const topicKey = isTopicProtocol ? (originalSrc.replace('topic://', '') || chapterId || displayAlt) : (chapterId || displayAlt);

  const initialSrc = originalSrc.startsWith('http://')
    ? originalSrc.replace('http://', 'https://')
    : originalSrc;

  const [currentSrc, setCurrentSrc] = useState<string>(initialSrc);
  const [triedProxy, setTriedProxy] = useState<boolean>(false);
  const [useIllustration, setUseIllustration] = useState<boolean>(isTopicProtocol);

  const handleError = () => {
    if (!triedProxy && initialSrc.startsWith('http') && !initialSrc.includes('fenbilim.net')) {
      setTriedProxy(true);
      setCurrentSrc(`https://images.weserv.nl/?url=${encodeURIComponent(initialSrc)}`);
    } else {
      setUseIllustration(true);
    }
  };

  return (
    <div className="my-8 rounded-2xl overflow-hidden shadow-sm border border-primary-200 bg-stone-50">
      {useIllustration || isTopicProtocol ? (
        <div className="w-full">
          <TopicIllustration topicId={topicKey} title={displayAlt} />
        </div>
      ) : (
        <div className="w-full flex items-center justify-center p-2 bg-stone-100/50 min-h-[160px]">
          <img
            src={currentSrc}
            alt={displayAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={handleError}
            className="max-h-[480px] w-auto max-w-full rounded-xl object-contain shadow-xs"
          />
        </div>
      )}

      {/* Modern Hikmetli Fen educational badge */}
      <div className="p-3 bg-[#e8f7f9] border-t-2 border-cyan-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="text-red-700 font-bold text-left flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-red-600 shrink-0" />
          <span>{displayAlt}</span>
        </div>

        <div className="flex items-center gap-2 text-2xs text-stone-900 bg-white px-3 py-1 rounded-lg border border-cyan-300 shrink-0 shadow-xs">
          <span className="font-bold text-stone-950">Hikmetli Fen Bilimleri</span>
          <span className="text-cyan-400 font-bold">|</span>
          <span className="text-red-700 font-semibold">Özgün Eğitim İllüstrasyonu</span>
        </div>
      </div>
    </div>
  );
};
