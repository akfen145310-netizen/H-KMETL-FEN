import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Compass,
  Feather,
  HelpCircle,
  Layers,
  Lightbulb,
  Menu,
  Search,
  Sparkles,
  Square,
  Volume2,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { uniteler, konular, siniflar, tefekkur, type Konu, type Tefekkur } from './data';
import { Metin } from './metin';
import { SesPaneli, useOkuyucu, gorunumOku, sesVar } from './ses';

type Sekme = 'tefekkur' | 'fen';

const RENK = ['bg-emerald-600', 'bg-sky-600', 'bg-amber-600', 'bg-violet-600', 'bg-rose-600', 'bg-indigo-600', 'bg-teal-600'];

function adresOku(): { id: string; sekme: Sekme } {
  const [id, sekme] = window.location.hash.replace(/^#\/?/, '').split('/');
  return {
    id: konular.some((k) => k.konu.id === id) ? id : konular[0].konu.id,
    sekme: sekme === 'fen' ? 'fen' : 'tefekkur',
  };
}

function okunanOku(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem('hikmetli-fene-okunan') ?? '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

function TefekkurGorunumu({ t }: { t: Tefekkur }) {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-transparent p-5 rounded-3xl border border-emerald-200 flex items-start gap-4">
        <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
          <Lightbulb className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-800">Hiç Düşündün Mü?</h2>
          <p className="text-slate-800 font-medium text-base mt-1 italic leading-relaxed whitespace-pre-line">{t.hicDusundunMu}</p>
        </div>
      </div>

      <section className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 space-y-4">
        <h2 className="flex items-center gap-2 text-emerald-700 text-lg font-bold">
          <Sparkles className="w-5 h-5" /> Temsilî Hikâye: {t.temsil.baslik}
        </h2>
        <p className="bg-amber-50/60 p-5 rounded-2xl border border-amber-200/70 leading-relaxed whitespace-pre-line">{t.temsil.hikaye}</p>
        <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <p className="text-sm text-emerald-900 font-medium">
            <span data-oku-blok className="font-bold block text-emerald-950">Hikmetten Çıkan Ders:</span>
            {t.temsil.ders}
          </p>
        </div>
      </section>

      <section className="bg-gradient-to-br from-sky-50 to-indigo-50/60 rounded-3xl p-6 sm:p-7 border border-sky-200 space-y-4">
        <h2 className="flex items-center gap-2 text-sky-800 text-lg font-bold">
          <Feather className="w-5 h-5" /> Eserden Sanatkâra
        </h2>
        {t.sanat.map((s) => (
          <div key={s.baslik} className="bg-white/80 p-5 rounded-2xl border border-sky-100">
            <h3 className="font-bold text-slate-900 mb-1">{s.baslik}</h3>
            <p className="leading-relaxed text-slate-700">{s.metin}</p>
          </div>
        ))}
      </section>

      <section className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 space-y-3">
        <h2 className="flex items-center gap-2 text-amber-700 text-lg font-bold">
          <Layers className="w-5 h-5" /> Birlik Mührü
        </h2>
        <p className="leading-relaxed text-slate-700 whitespace-pre-line">{t.birlik}</p>
      </section>

      <section className="bg-white rounded-3xl p-6 sm:p-7 border border-violet-200 space-y-4">
        <h2 className="flex items-center gap-2 text-violet-700 text-lg font-bold">
          <Compass className="w-5 h-5" /> Allah’ın Varlığına Delil
        </h2>
        <p className="leading-relaxed text-slate-700">{t.delil.giris}</p>
        <ol className="space-y-2">
          {t.delil.basamaklar.map((b, i) => (
            <li key={b} className="flex items-start gap-3 bg-violet-50 border border-violet-100 rounded-2xl p-4">
              <span data-okuma-yok className="w-7 h-7 rounded-lg bg-violet-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <span className="leading-relaxed">{b}</span>
            </li>
          ))}
        </ol>
      </section>

      <div className="bg-amber-50 rounded-3xl p-5 border border-amber-200 flex items-start gap-3">
        <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-amber-950 font-medium leading-relaxed">
          <span data-oku-blok className="font-bold block">Sıra sende</span>
          {t.soru}
        </p>
      </div>
    </div>
  );
}

function FenGorunumu({ konu }: { konu: Konu }) {
  const ilkEk = konu.bolumler.findIndex((b) => b.ek);
  return (
    <div className="space-y-6">
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-6">
        <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-emerald-600" /> Konu Anlatımı
        </h2>
        {konu.bolumler.map((b, i) => (
          <article key={`${i}-${b.baslik}`} className="space-y-3">
            {i === ilkEk && (
              <p data-okuma-yok className="text-xs font-bold uppercase tracking-wider text-slate-500 border-t border-slate-100 pt-5">
                Pekiştirme
              </p>
            )}
            <h3 className="text-base sm:text-lg font-bold text-emerald-800">{b.baslik}</h3>
            <Metin metin={b.metin} />
            {b.gorsel && (
              <figure>
                <img
                  src={`${import.meta.env.BASE_URL}gorsel/${b.gorsel.dosya}`}
                  alt={b.gorsel.alt}
                  loading="lazy"
                  className="w-full max-w-xl mx-auto rounded-2xl border border-slate-200"
                />
              </figure>
            )}
          </article>
        ))}
      </section>
      <p data-okuma-yok className="text-center text-sm text-slate-500">
        Konu anlatım kısmı{' '}
        <a href="https://altinders.vercel.app" target="_blank" rel="noreferrer" className="font-bold text-emerald-700 underline">
          Altınders
        </a>
        ’ten alınmıştır.
      </p>
    </div>
  );
}

export default function App() {
  const [adres, setAdres] = useState(adresOku);
  const [menu, setMenu] = useState(false);
  const [ara, setAra] = useState('');
  const [okunan, setOkunan] = useState(okunanOku);

  useEffect(() => {
    const dinle = () => setAdres(adresOku());
    window.addEventListener('hashchange', dinle);
    return () => window.removeEventListener('hashchange', dinle);
  }, []);

  const { unite, konu, numara, sinif } = konular.find((k) => k.konu.id === adres.id)!;
  const sinifKonulari = konular.filter((k) => k.sinif === sinif);
  const sira = sinifKonulari.findIndex((k) => k.konu.id === konu.id);
  const t = tefekkur[konu.id];
  const { sekme } = adres;
  const icerik = useRef<HTMLDivElement>(null);
  const okuyucu = useOkuyucu(icerik, `${konu.id}/${sekme}`);
  const [sesGorunumu, setSesGorunumu] = useState(gorunumOku);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenu(false);
    document.title = `${konu.baslik} · Hikmetli Fen`;
  }, [konu]);

  const git = (id: string, s: Sekme = 'tefekkur') => {
    window.location.hash = `/${id}/${s}`;
  };

  const okunduDegistir = () => {
    const yeni = okunan.includes(konu.id) ? okunan.filter((x) => x !== konu.id) : [...okunan, konu.id];
    setOkunan(yeni);
    try {
      localStorage.setItem('hikmetli-fene-okunan', JSON.stringify(yeni));
    } catch {
      /* depolama kapalıysa işaret yalnız bu oturumda kalır */
    }
  };

  const aranan = ara.trim().toLocaleLowerCase('tr');
  const tamam = sinifKonulari.filter((k) => okunan.includes(k.konu.id)).length;
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 h-18 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto h-full px-4 flex items-center justify-between gap-3">
          <a href={`#/${konular[0].konu.id}/tefekkur`} className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 flex items-center justify-center text-xl">
              🌿
            </span>
            <span>
              <span className="block font-extrabold text-slate-900 text-lg leading-tight whitespace-nowrap">Hikmetli Fen</span>
              <span className="hidden sm:block text-xs text-slate-500">{sinif}. Sınıf · Keşif Atölyesi</span>
            </span>
          </a>
          <nav aria-label="Sınıf seçimi" className="flex items-center gap-1 ml-auto">
            {siniflar.map((s) => (
              <a
                key={s}
                href={`#/${konular.find((k) => k.sinif === s)!.konu.id}/tefekkur`}
                aria-current={s === sinif ? 'true' : undefined}
                className={`w-9 h-9 sm:w-auto sm:px-3 flex items-center justify-center rounded-xl text-xs font-bold ${
                  s === sinif ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {s}
                <span className="hidden sm:inline">. Sınıf</span>
              </a>
            ))}
          </nav>
          <button
            onClick={() => setMenu(!menu)}
            className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 text-xs font-bold"
          >
            <Menu className="w-4 h-4" /> <span className="hidden sm:inline">Konular</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {menu && <div className="fixed inset-0 top-18 bg-slate-900/40 z-10 lg:hidden" onClick={() => setMenu(false)} />}
        <aside
          className={`${menu ? 'flex' : 'hidden'} lg:flex fixed lg:sticky top-18 left-0 z-20 h-[calc(100vh-4.5rem)] w-80 shrink-0 bg-white border-r border-slate-200 flex-col`}
        >
          <div className="p-4 border-b border-slate-100 space-y-3 bg-slate-50/50">
            <label className="relative block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={ara}
                onChange={(e) => setAra(e.target.value)}
                placeholder="Konu ara..."
                aria-label="Konu ara"
                className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </label>
            <div className="bg-white p-2.5 rounded-xl border border-slate-200">
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                <span>Okuma İlerlemesi</span>
                <span className="text-emerald-700 font-bold">
                  {tamam}/{sinifKonulari.length}
                </span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500" style={{ width: `${(tamam / sinifKonulari.length) * 100}%` }} />
              </div>
            </div>
          </div>
          <nav className="flex-1 overflow-y-auto p-3 space-y-3">
            {uniteler.filter((u) => u.id[1] === String(sinif)).map((u, ui) => {
              const liste = konular.filter((k) => k.unite.id === u.id && k.konu.baslik.toLocaleLowerCase('tr').includes(aranan));
              if (!liste.length) return null;
              return (
                <div key={u.id} className="rounded-2xl border border-slate-200 overflow-hidden">
                  <div className="p-3 flex items-center gap-2 bg-slate-50">
                    <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0 ${RENK[ui % RENK.length]}`}>
                      {u.sira}
                    </span>
                    <h2 className="text-xs font-bold text-slate-900 leading-tight">
                      {u.emoji} {u.baslik}
                    </h2>
                  </div>
                  <div className="p-1.5 space-y-1">
                    {liste.map((k) => {
                      const aktif = k.konu.id === konu.id;
                      return (
                        <button
                          key={k.konu.id}
                          onClick={() => {
                            setMenu(false);
                            git(k.konu.id);
                          }}
                          aria-current={aktif ? 'page' : undefined}
                          className={`w-full text-left p-2.5 rounded-xl text-xs flex items-start gap-2 cursor-pointer ${
                            aktif ? 'bg-emerald-500 text-white font-semibold' : 'text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <span className={`px-1.5 py-0.5 rounded text-[11px] font-bold ${aktif ? 'bg-white/20' : 'bg-slate-100 text-slate-600'}`}>
                            {k.numara}
                          </span>
                          <span className="flex-1 leading-snug">{k.konu.baslik}</span>
                          {okunan.includes(k.konu.id) && <CheckCircle2 className={`w-4 h-4 shrink-0 ${aktif ? 'text-white' : 'text-emerald-500'}`} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 min-w-0 max-w-5xl mx-auto px-4 py-6 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-3 py-1 rounded-xl text-xs font-bold uppercase text-white ${RENK[(unite.sira - 1) % RENK.length]}`}>
                {unite.sira}. Ünite
              </span>
              <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-xl">{numara}</span>
              <span className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-xl">
                {konu.kodlar.join(', ')}
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight mt-3">{konu.baslik}</h1>
            <p className="text-sm text-slate-600 mt-1">Tefekkür: {t.baslik}</p>
            <div className="mt-5 border-t border-slate-100 pt-4 flex flex-wrap gap-2">
              {(
                [
                  ['tefekkur', '1. Tefekkür Yolculuğu', Compass, 'bg-emerald-600'],
                  ['fen', '2. Fen: Konu Anlatımı', BookOpen, 'bg-sky-600'],
                ] as const
              ).map(([ad, yazi, Simge, renk]) => (
                <button
                  key={ad}
                  onClick={() => git(konu.id, ad)}
                  aria-pressed={sekme === ad}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold cursor-pointer ${
                    sekme === ad ? `${renk} text-white shadow-md` : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Simge className="w-4 h-4" /> {yazi}
                </button>
              ))}
              {sesVar && (
                <button
                  onClick={() => {
                    if (okuyucu.durum === 'okuyor') return okuyucu.durdur();
                    setSesGorunumu('panel');
                    okuyucu.baslat();
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 cursor-pointer"
                >
                  {okuyucu.durum === 'okuyor' ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  {okuyucu.durum === 'okuyor' ? 'Durdur' : 'Dinle'}
                </button>
              )}
            </div>
          </div>

          <div ref={icerik}>{sekme === 'tefekkur' ? <TefekkurGorunumu t={t} /> : <FenGorunumu konu={konu} />}</div>

          <div className="flex flex-wrap items-center justify-between gap-3 pb-8">
            <button
              disabled={sira === 0}
              onClick={() => git(sinifKonulari[sira - 1].konu.id)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold bg-white border border-slate-200 disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Önceki
            </button>
            <button
              onClick={okunduDegistir}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold cursor-pointer ${
                okunan.includes(konu.id) ? 'bg-emerald-100 text-emerald-900' : 'bg-emerald-600 text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" /> {okunan.includes(konu.id) ? 'Okundu' : 'Okudum'}
            </button>
            <button
              disabled={sira === sinifKonulari.length - 1}
              onClick={() => git(sinifKonulari[sira + 1].konu.id)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold bg-white border border-slate-200 disabled:opacity-40 cursor-pointer"
            >
              Sonraki <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </main>
      </div>
      <SesPaneli okuyucu={okuyucu} gorunum={sesGorunumu} setGorunum={setSesGorunumu} />
    </div>
  );
}
