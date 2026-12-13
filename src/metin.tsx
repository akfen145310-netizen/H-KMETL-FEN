import type { ReactNode } from 'react';

// Altınders metin biçimi: satır sonu = paragraf, "- " = madde, **kalın**.
const kalin = (s: string) =>
  s.split('**').map((p, i) => (i % 2 ? <strong key={i} className="text-slate-900">{p}</strong> : p));

export const duz = (s: string) => s.replace(/\*\*/g, '').replace(/^- /gm, '').replace(/\n/g, ' ');

export function Metin({ metin }: { metin: string }) {
  const bloklar: ReactNode[] = [];
  let maddeler: string[] = [];
  const bosalt = () => {
    if (!maddeler.length) return;
    bloklar.push(
      <ul key={bloklar.length} className="list-disc pl-5 space-y-1">
        {maddeler.map((m, i) => <li key={i}>{kalin(m)}</li>)}
      </ul>,
    );
    maddeler = [];
  };
  for (const satir of metin.split('\n').map((s) => s.trim())) {
    if (satir.startsWith('- ')) maddeler.push(satir.slice(2));
    else {
      bosalt();
      if (satir) bloklar.push(<p key={bloklar.length}>{kalin(satir)}</p>);
    }
  }
  bosalt();
  return <div className="space-y-2 leading-relaxed text-slate-700">{bloklar}</div>;
}
