import { useEffect, useRef, useState, type PointerEvent, type RefObject } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, SkipBack, SkipForward, Square, Volume2 } from 'lucide-react';

export const sesVar = 'speechSynthesis' in window;

type Cumle = { metin: string; aralik: Range; blok: Element };
export type Durum = 'durdu' | 'okuyor' | 'duraklatildi';

const BLOK = 'h2, h3, p, li, [data-oku-blok]';
// Cümle sonu: noktalama + boşluk + büyük harf/rakam/tırnak. "8. sınıf" gibi yazımlar bölünmez.
const SINIR = /[.!?…]+["”’)]*(?=\s+["“‘(]?[A-ZÇĞİÖŞÜ0-9])/g;

// Ekrandaki metni cümlelere ayırır; her cümlenin sayfadaki yerini de tutar.
function cumleler(kok: HTMLElement): Cumle[] {
  const bloklar: { blok: Element; dugumler: Text[] }[] = [];
  const gez = document.createTreeWalker(kok, NodeFilter.SHOW_TEXT);
  while (gez.nextNode()) {
    const d = gez.currentNode as Text;
    const ust = d.parentElement!;
    if (ust.closest('[data-okuma-yok]')) continue;
    const blok = ust.closest(BLOK) ?? ust;
    const son = bloklar[bloklar.length - 1];
    if (son?.blok === blok) son.dugumler.push(d);
    else bloklar.push({ blok, dugumler: [d] });
  }

  return bloklar.flatMap(({ blok, dugumler }) => {
    const tum = dugumler.map((d) => d.data).join('');
    const yer = (i: number): [Text, number] => {
      for (const d of dugumler) {
        if (i <= d.length) return [d, i];
        i -= d.length;
      }
      const d = dugumler[dugumler.length - 1];
      return [d, d.length];
    };
    const sinirlar = [...tum.matchAll(SINIR)].map((m) => m.index + m[0].length);
    let bas = 0;
    return [...sinirlar, tum.length].flatMap((bitis) => {
      const parca = tum.slice(bas, bitis);
      const ilk = bas + parca.length - parca.trimStart().length;
      bas = bitis;
      if (!/[\p{L}\p{N}]/u.test(parca)) return [];
      const aralik = document.createRange();
      aralik.setStart(...yer(ilk));
      aralik.setEnd(...yer(ilk + parca.trim().length));
      return [{ metin: parca.trim(), aralik, blok }];
    });
  });
}

function boyaSil() {
  globalThis.CSS?.highlights?.delete('okunan');
  document.querySelector('.okunan-blok')?.classList.remove('okunan-blok');
}

function boya({ aralik, blok }: Cumle) {
  boyaSil();
  // Cümle boyamayı desteklemeyen eski tarayıcıda bütün paragraf boyanır.
  if (globalThis.CSS?.highlights) CSS.highlights.set('okunan', new Highlight(aralik));
  else blok.classList.add('okunan-blok');
  const k = aralik.getBoundingClientRect();
  if (k.top < 90 || k.bottom > window.innerHeight * 0.7) {
    window.scrollBy({ top: k.top - window.innerHeight * 0.3, behavior: 'smooth' });
  }
}

function sakla(anahtar: string, deger: string) {
  try {
    localStorage.setItem(anahtar, deger);
  } catch {
    /* depolama kapalıysa ayar yalnız bu oturumda kalır */
  }
}

function al(anahtar: string) {
  try {
    return localStorage.getItem(anahtar);
  } catch {
    return null;
  }
}

export function useOkuyucu(kok: RefObject<HTMLElement | null>, sayfa: string) {
  const [durum, setDurum] = useState<Durum>('durdu');
  const [hiz, setHizDurumu] = useState(() => Number(al('hikmetli-fene-ses-hizi')) || 1);
  const liste = useRef<Cumle[]>([]);
  const sira = useRef(0);
  const hizRef = useRef(hiz);
  const tur = useRef(0); // iptal edilen okumanın geç gelen olaylarını yok saymak için
  const soz = useRef<SpeechSynthesisUtterance | null>(null); // Chrome nesneyi erken silmesin
  const bekleyen = useRef(0);

  const sus = () => {
    tur.current++;
    window.clearTimeout(bekleyen.current);
    window.speechSynthesis?.cancel();
  };

  const durdur = () => {
    sus();
    boyaSil();
    sira.current = 0;
    setDurum('durdu');
  };

  const oku = (i: number) => {
    sus();
    const c = liste.current[i];
    if (!c) return durdur();
    const benim = tur.current;
    sira.current = i;
    boya(c);
    const s = new SpeechSynthesisUtterance(c.metin);
    s.lang = 'tr-TR';
    s.rate = hizRef.current;
    s.onend = () => benim === tur.current && oku(i + 1);
    s.onerror = () => benim === tur.current && durdur();
    soz.current = s;
    window.speechSynthesis.speak(s);
    setDurum('okuyor');
  };

  const baslat = () => {
    if (!sesVar || !kok.current) return;
    if (durum === 'durdu') {
      liste.current = cumleler(kok.current);
      oku(0);
    } else oku(sira.current);
  };

  const duraklat = () => {
    sus();
    setDurum('duraklatildi');
  };

  const atla = (adim: number) => {
    if (durum === 'durdu') return;
    const i = Math.max(0, Math.min(liste.current.length - 1, sira.current + adim));
    if (durum === 'okuyor') return oku(i);
    sira.current = i;
    boya(liste.current[i]);
  };

  const setHiz = (yeni: number) => {
    hizRef.current = yeni;
    setHizDurumu(yeni);
    sakla('hikmetli-fene-ses-hizi', String(yeni));
    if (durum === 'okuyor') {
      window.clearTimeout(bekleyen.current);
      bekleyen.current = window.setTimeout(() => oku(sira.current), 300);
    }
  };

  useEffect(() => durdur, [sayfa]);

  return { durum, hiz, setHiz, baslat, duraklat, durdur, atla };
}

// Sağa doğru sürükleme: eşik aşılırsa iter() çalışır.
function useSagaIt(iter: () => void) {
  const [kayma, setKayma] = useState(0);
  const suruklendi = useRef(false);
  return {
    kayma,
    suruklendi,
    olaylar: {
      onPointerDown: (e: PointerEvent<HTMLElement>) => {
        suruklendi.current = false;
        if ((e.target as Element).closest('input')) return;
        const x0 = e.clientX;
        let dx = 0;
        // Pencere dinlenir: hızlı itişte imleç düğmenin dışına çıksa da hareket kaçmaz.
        const oynat = (o: globalThis.PointerEvent) => {
          dx = Math.max(0, o.clientX - x0);
          if (dx > 6) suruklendi.current = true;
          setKayma(dx);
        };
        const birak = () => {
          window.removeEventListener('pointermove', oynat);
          window.removeEventListener('pointerup', birak);
          window.removeEventListener('pointercancel', birak);
          setKayma(0);
          if (dx > 30) iter();
        };
        window.addEventListener('pointermove', oynat);
        window.addEventListener('pointerup', birak);
        window.addEventListener('pointercancel', birak);
      },
    },
  };
}

export type Gorunum = 'dugme' | 'panel' | 'gizli';

export function gorunumOku(): Gorunum {
  return al('hikmetli-fene-ses-gizli') === '1' ? 'gizli' : 'dugme';
}

export function SesPaneli({
  okuyucu,
  gorunum,
  setGorunum,
}: {
  okuyucu: ReturnType<typeof useOkuyucu>;
  gorunum: Gorunum;
  setGorunum: (g: Gorunum) => void;
}) {
  const { durum, hiz, setHiz, baslat, duraklat, durdur, atla } = okuyucu;
  const dugme = useSagaIt(() => setGorunum('gizli'));
  const panel = useSagaIt(() => setGorunum('dugme'));

  useEffect(() => sakla('hikmetli-fene-ses-gizli', gorunum === 'gizli' ? '1' : '0'), [gorunum]);

  if (!sesVar) return null;

  if (gorunum === 'gizli') {
    return (
      <button
        onClick={() => setGorunum('dugme')}
        aria-label="Ses düğmesini göster"
        className="fixed right-0 bottom-24 z-40 w-5 h-16 rounded-l-xl bg-emerald-600/80 text-white flex items-center justify-center cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
    );
  }

  if (gorunum === 'dugme') {
    return (
      <button
        {...dugme.olaylar}
        onClick={() => !dugme.suruklendi.current && setGorunum('panel')}
        aria-label="Ses ayarını aç (gizlemek için sağa itin)"
        title="Ses ayarı (gizlemek için sağa itin)"
        style={{ transform: `translateX(${dugme.kayma}px)`, touchAction: 'none' }}
        className="fixed right-3 bottom-24 z-40 w-14 h-14 rounded-full bg-emerald-600 text-white shadow-lg flex items-center justify-center cursor-pointer select-none"
      >
        <Volume2 className="w-6 h-6" />
      </button>
    );
  }

  const yan = 'w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center cursor-pointer disabled:opacity-40';
  return (
    <section
      {...panel.olaylar}
      aria-label="Ses ayarı"
      style={{ transform: `translateX(${panel.kayma}px)`, touchAction: 'pan-y' }}
      className="fixed right-0 bottom-24 z-40 w-60 rounded-l-3xl bg-white border border-r-0 border-slate-200 shadow-xl p-4 space-y-3 select-none"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-900">Sesli Okuma</h2>
        <button onClick={() => setGorunum('dugme')} aria-label="Ses panelini kapat" className="text-slate-500 cursor-pointer px-1">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      <div className="flex items-center justify-between">
        <button onClick={() => atla(-1)} disabled={durum === 'durdu'} aria-label="Önceki cümle" className={yan}>
          <SkipBack className="w-4 h-4" />
        </button>
        <button
          onClick={durum === 'okuyor' ? duraklat : baslat}
          aria-label={durum === 'okuyor' ? 'Duraklat' : 'Oku'}
          className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center cursor-pointer"
        >
          {durum === 'okuyor' ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
        </button>
        <button onClick={() => atla(1)} disabled={durum === 'durdu'} aria-label="Sonraki cümle" className={yan}>
          <SkipForward className="w-4 h-4" />
        </button>
        <button onClick={durdur} disabled={durum === 'durdu'} aria-label="Durdur" className={yan}>
          <Square className="w-4 h-4" />
        </button>
      </div>
      <label className="block">
        <span className="flex justify-between text-xs font-semibold text-slate-700">
          <span>Okuma hızı</span>
          <span className="text-emerald-700 font-bold">{hiz.toFixed(2).replace('.', ',')}×</span>
        </span>
        <input
          type="range"
          min={0.5}
          max={2}
          step={0.05}
          value={hiz}
          onChange={(e) => setHiz(Number(e.target.value))}
          className="w-full accent-emerald-600"
        />
        <span className="flex justify-between text-[11px] text-slate-500">
          <span>Yavaş</span>
          <span>Hızlı</span>
        </span>
      </label>
    </section>
  );
}
