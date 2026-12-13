export interface Bolum {
  baslik: string;
  metin: string;
  ek?: boolean;
  gorsel?: { dosya: string; alt: string };
}
export interface Konu {
  id: string;
  baslik: string;
  kodlar: string[];
  bolumler: Bolum[];
}
export interface Unite {
  id: string;
  sira: number;
  baslik: string;
  emoji: string;
  konular: Konu[];
}
export interface Tefekkur {
  baslik: string;
  hicDusundunMu: string;
  temsil: { baslik: string; hikaye: string; ders: string };
  sanat: { baslik: string; metin: string }[];
  birlik: string;
  delil: { giris: string; basamaklar: string[] };
  soru: string;
}

const oku = <T,>(dosyalar: Record<string, unknown>) => Object.values(dosyalar) as T[];

export const uniteler = oku<Unite[]>(import.meta.glob('./data/fen?.json', { eager: true, import: 'default' })).flat();
export const tefekkur: Record<string, Tefekkur> = Object.assign(
  {},
  ...oku<Record<string, Tefekkur>>(import.meta.glob('./data/tefekkur/*.json', { eager: true, import: 'default' })),
);
export const konular = uniteler.flatMap((unite) =>
  unite.konular.map((konu, i) => ({ unite, konu, sinif: Number(unite.id[1]), numara: `${unite.sira}.${i + 1}` })),
);
export const siniflar = [...new Set(konular.map((k) => k.sinif))].sort();
