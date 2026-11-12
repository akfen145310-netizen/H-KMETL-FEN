import React from 'react';
import { 
  Globe, 
  Dna, 
  Gauge, 
  Atom, 
  Wrench, 
  Leaf, 
  Zap 
} from 'lucide-react';

interface IllustrationProps {
  topicId: string;
  title?: string;
}

export const Grade8Illustration: React.FC<IllustrationProps> = ({ topicId }) => {
  // 8-u1: Mevsimler ve İklim
  if (topicId.includes('8-u1')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Globe className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              23°27' Eksen Eğikliği, Mevsimler ve İklim Basıncı
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            8. Sınıf • 1. Ünite
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-center">
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <span className="text-red-600 font-bold block mb-1 text-sm">21 Haziran</span>
            <span className="text-stone-900 font-normal">KYK Yaz, GYK Kış; Yengeç Dönencesi'ne dik ışınlar</span>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <span className="text-red-600 font-bold block mb-1 text-sm">23 Eylül</span>
            <span className="text-stone-900 font-normal">Sonbahar Ekinoksu; Ekvator'a dik, 12 saat gece/gündüz</span>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <span className="text-red-600 font-bold block mb-1 text-sm">21 Aralık</span>
            <span className="text-stone-900 font-normal">KYK Kış, GYK Yaz; Oğlak Dönencesi'ne dik ışınlar</span>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <span className="text-red-600 font-bold block mb-1 text-sm">21 Mart</span>
            <span className="text-stone-900 font-normal">İlkbahar Ekinoksu; tabiatın dengelenip uyanışı</span>
          </div>
        </div>
        <div className="mt-3 p-3 bg-white rounded-xl border border-cyan-200 text-xs text-stone-900 text-center font-medium shadow-xs">
          <strong>Rüzgar Kuralı:</strong> Hava akımı daima <strong>Yüksek Basınç (Soğuk, Yoğun) ➔ Alçak Basınç (Sıcak, Yükselici)</strong> alanına doğru eser.
        </div>
      </div>
    );
  }

  // 8-u2: DNA ve Genetik Kod, Kalıtım, Mutasyon, Biyoteknoloji
  if (topicId.includes('8-u2')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Dna className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              DNA, Genetik Kod ve Kalıtım İntizamı
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            8. Sınıf • 2. Ünite
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1.5 text-sm font-bold">Hiyerarşik Sıralama:</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Kromozom ➔ DNA ➔ Gen ➔ Nükleotid (Şifre: <strong>KeDiGeNi</strong>). Nükleotid = Fosfat + Deoksiriboz Şekeri + Organik Baz (A-T, G-S).
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1.5 text-sm font-bold">Mendel Kalıtımı:</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              İki melez döl çaprazlandığında (Aa × Aa): %25 Saf Baskın (AA), %50 Melez Baskın (Aa), %25 Saf Çekinik (aa) fenotip oluşur.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1.5 text-sm font-bold">Mutasyon vs Modifikasyon:</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Mutasyon DNA'nın gen yapısını kalıcı bozar (Albinoluk, orak hücre); Modifikasyon ise genin işleyişini çevre etkisiyle geçici değiştirir.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 8-u3: Basınç (Katı, Sıvı, Gaz)
  if (topicId.includes('8-u3') || topicId.includes('basinc')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Gauge className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Basınç İlkeleri: Katı, Sıvı ve Gaz Dairesi
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            8. Sınıf • 3. Ünite
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Katı Basıncı (P = F / S)</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Kuvvet (ağırlık) arttıkça basınç artar; temas yüzeyi arttıkça basınç azalır (Tırların çok tekerlekli olması).
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Sıvı Basıncı (P = h · d · g)</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Derinlik (h) ve sıvının yoğunluğu (d) ile doğru orantılıdır; kabın şekline kesinlikle bağlı değildir.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Pascal Prensibi & Gazlar</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Sıvılar basıncı her doğrultuda aynen iletir (Hidrolik frenler, berber koltukları). Açık hava basıncı Torricelli deneyiyle ölçülmüştür.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 8-u4: Madde ve Endüstri (Periyodik Tablo, Tepkimeler, Asit-Baz, Isı)
  if (topicId.includes('8-u4')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Atom className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Periyodik Tablo, Kimyasal Tepkimeler ve Asit-Baz Skalası
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            8. Sınıf • 4. Ünite
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Periyodik Sistem</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Artan atom numarasına göre dizilir; 7 periyot ve 18 grup (8A). Sol tarafta metaller, sağda ametaller ve soygazlar bulunur.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Kütlenin Korunumu Kanunu</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Kimyasal tepkimelerde giren maddelerin toplam kütlesi oluşan ürünlerin toplam kütlesine eşittir; atom sayısı ve cinsi korunur.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">pH Cetveli (0 - 14)</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              0-7 arası Asit (ekşi, mavi turnusolu kırmızı yapar); 7 Nötr; 7-14 arası Baz (acı, ele kayganlık verir, kırmızı turnusolu mavi yapar).
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 8-u5: Basit Makineler
  if (topicId.includes('8-u5') || topicId.includes('basit-makineler')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Wrench className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Basit Makineler: Kuvvet Kazancı ve İş Kolaylığı
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            8. Sınıf • 5. Ünite
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">1. Kaldıraç</strong>
            <p className="text-stone-900 font-normal">Kuvvet kolu / Yük kolu oranı ile kuvvet kazancı sağlar.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">2. Makaralar</strong>
            <p className="text-stone-900 font-normal">Sabit makara yön değiştirir; hareketli makara 2 kat kuvvet kazancı verir.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">3. Eğik Düzlem</strong>
            <p className="text-stone-900 font-normal">Daima kuvvet kazancı sağlar; yol uzadıkça çekme kuvveti küçülür.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">4. Çıkrık & Dişliler</strong>
            <p className="text-stone-900 font-normal">Kuyulardan su çeken döner yarıçap kollarıyla kuvvetten kazanç sunar.</p>
          </div>
        </div>
        <div className="mt-3 text-center text-xs text-stone-900 font-bold bg-white p-2.5 rounded-xl border border-cyan-200 shadow-xs">
          ⚠️ TEMEL YASA: Hiçbir basit makinede İŞTEN veya ENERJİDEN kazanç sağlanamaz; sadece kuvvetten veya yoldan kazanç vardır!
        </div>
      </div>
    );
  }

  // 8-u6: Fotosentez, Solunum, Madde Döngüleri
  if (topicId.includes('8-u6')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Fotosentez, Hücresel Solunum ve Madde Döngüleri
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            8. Sınıf • 6. Ünite
          </span>
        </div>
        <div className="grid md:grid-cols-2 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1.5 text-sm font-bold">Fotosentez (Işıkta & Kloroplastta):</strong>
            <div className="font-mono text-xs bg-cyan-50 p-2.5 rounded-lg text-stone-950 font-bold border border-cyan-200 mb-1.5">
              6CO₂ + 6H₂O + Güneş Işığı ➔ C₆H₁₂O₆ (Besin) + 6O₂
            </div>
            <p className="text-stone-900 font-normal">Oksijen ve organik besin üreterek tüm yeryüzü sofrasını donatır.</p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1.5 text-sm font-bold">Oksijenli Solunum (Mitokondride):</strong>
            <div className="font-mono text-xs bg-cyan-50 p-2.5 rounded-lg text-stone-950 font-bold border border-cyan-200 mb-1.5">
              C₆H₁₂O₆ + 6O₂ ➔ 6CO₂ + 6H₂O + 38 ATP (Canlılık Enerjisi)
            </div>
            <p className="text-stone-900 font-normal">Gece ve gündüz kesintisiz çalışarak hayat için gereken enerjiyi üretir.</p>
          </div>
        </div>
      </div>
    );
  }

  // 8-u7: Elektrik Enerjisinin Dönüşümü ve Güvenlik
  return (
    <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
      <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
        <div className="flex items-center gap-2">
          <Zap className="w-6 h-6 text-red-600" />
          <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
            Elektrik Enerjisinin Dönüşümü ve Sigorta Emniyeti
          </span>
        </div>
        <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
          8. Sınıf • 7. Ünite
        </span>
      </div>
      <div className="grid md:grid-cols-3 gap-3.5 text-xs">
        <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
          <strong className="text-red-600 block mb-1 text-sm font-bold">Elektrik ➔ Isı & Işık</strong>
          <p className="text-stone-900 font-normal leading-relaxed">
            Filamanlı ampuller, elektrikli ocaklar ve fırınlarda direnç etkisiyle ısı ve ışık yayılımı gerçekleşir.
          </p>
        </div>
        <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
          <strong className="text-red-600 block mb-1 text-sm font-bold">Elektrik ➔ Hareket</strong>
          <p className="text-stone-900 font-normal leading-relaxed">
            Elektrik motorları sayesinde çamaşır makinesi, vantilatör ve hızlı trenlerde kinetik enerjiye dönüşür.
          </p>
        </div>
        <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
          <strong className="text-red-600 block mb-1 text-sm font-bold">Sigorta & Topraklama</strong>
          <p className="text-stone-900 font-normal leading-relaxed">
            Aşırı akım geçtiğinde eriyerek devreyi kesen emniyet sistemi ve yıldırımdan koruyan topraklı paratoner hattı.
          </p>
        </div>
      </div>
    </div>
  );
};
