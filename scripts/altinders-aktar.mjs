// Altınders deposundan YALNIZ konu anlatımını (metin + görsel) alır.
// Kavramlar, kavram yanılgıları, "dikkat edilecekler", LGS kutuları, formüller,
// etkinlik ve sorular alınmaz.
// Kullanım: node scripts/altinders-aktar.mjs <altinders-klasoru>
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const [kaynak] = process.argv.slice(2);
if (!kaynak) throw new Error('Altınders klasörünün yolunu verin.');

fs.mkdirSync('public/gorsel', { recursive: true });
fs.mkdirSync('src/data', { recursive: true });

for (const sinif of [5, 6, 7, 8]) {
  const ortam = { window: {} };
  vm.createContext(ortam);
  vm.runInContext(fs.readFileSync(path.join(kaynak, `data${sinif}.js`), 'utf8'), ortam);

  const uniteler = ortam.window.FEN[sinif].map((u) => ({
    id: u.id,
    sira: u.sira,
    baslik: u.baslik,
    emoji: u.emoji,
    konular: u.konular.map((k) => ({
      id: k.id,
      baslik: k.baslik,
      kodlar: k.kazanimlar.map((x) => x.kod),
      bolumler: k.ozet
        .filter((b) => b.baslik.trim() !== 'Dikkat edilecekler')
        .map((b) => {
          const bolum = { baslik: b.baslik, metin: b.metin };
          if (b.ek) bolum.ek = true;
          if (b.gorsel?.dosya) {
            const hedef = path.join('public/gorsel', b.gorsel.dosya);
            fs.copyFileSync(path.join(kaynak, 'gorsel', `s${sinif}`, b.gorsel.dosya), hedef);
            bolum.gorsel = { dosya: b.gorsel.dosya, alt: b.gorsel.alt ?? '' };
          }
          return bolum;
        }),
    })),
  }));

  fs.writeFileSync(`src/data/fen${sinif}.json`, JSON.stringify(uniteler, null, 1));
  console.log(`${sinif}. sınıf: ${uniteler.length} ünite, ${uniteler.reduce((n, u) => n + u.konular.length, 0)} konu`);
}
