import React from 'react';
import { 
  Sun, 
  Moon, 
  Globe, 
  Compass, 
  Layers, 
  Activity, 
  Eye, 
  Lightbulb, 
  Scale, 
  Thermometer, 
  Sparkles,
  Recycle
} from 'lucide-react';

interface IllustrationProps {
  topicId: string;
  title?: string;
}

export const Grade5Illustration: React.FC<IllustrationProps> = ({ topicId }) => {
  // 5-u1-c1: Güneş
  if (topicId.includes('5-u1-c1') || topicId.includes('gunes')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Sun className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Güneş'in Anatomisi ve Tabakaları
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            5. Sınıf • 1. Ünite / 1. Bölüm
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-4 items-center">
          <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <div className="relative w-36 h-36 rounded-full bg-radial from-yellow-200 via-amber-400 to-orange-500 flex items-center justify-center shadow-md border-4 border-amber-300">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-red-700 font-bold text-2xs text-center shadow-xs">
                Çekirdek<br/>15 Milyon °C
              </div>
              <div className="absolute top-3 right-5 w-3 h-3 bg-stone-900 rounded-full" title="Güneş Lekesi" />
            </div>
            <span className="text-xs text-stone-900 mt-2 font-bold">Güneş Lekeleri (Soğuk Bölgeler)</span>
          </div>
          <div className="md:col-span-2 space-y-2.5 text-xs text-stone-900">
            <div className="p-3 rounded-xl bg-white border border-cyan-200 shadow-xs">
              <strong className="text-red-600 block mb-0.5 text-sm">1. Çekirdek & Işınım Katmanı:</strong>
              Hidrojen helyuma dönüşerek devasa ısı ve ışık enerjisi saçar; kainat sarayının sönmeyen lambasıdır.
            </div>
            <div className="p-3 rounded-xl bg-white border border-cyan-200 shadow-xs">
              <strong className="text-red-600 block mb-0.5 text-sm">2. Işık Küre (Fotosfer):</strong>
              Yaklaşık 6.000 °C sıcaklıkta gözle gördüğümüz yüzey tabakasıdır; yeryüzünü şefkatle aydınlatır.
            </div>
            <div className="p-3 rounded-xl bg-white border border-cyan-200 shadow-xs">
              <strong className="text-red-600 block mb-0.5 text-sm">3. Renk Küre & Taç Küre:</strong>
              Tam tutulmalarda hare şeklinde beliren dış plazma atmosferidir.
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 5-u1-c2: Ay
  if (topicId.includes('5-u1-c2') || topicId.includes('5-u1-ay')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Moon className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Ay'ın 4 Ana Evresi ve Yörüngesi
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            5. Sınıf • 1. Ünite / 2. Bölüm
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <div className="w-12 h-12 rounded-full bg-stone-800 border-2 border-stone-400 mx-auto mb-2" />
            <span className="font-bold text-red-600 block text-sm">1. Yeni Ay</span>
            <span className="text-stone-900 font-medium mt-1 block">Karanlık yüz bize dönük</span>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <div className="w-12 h-12 rounded-full bg-stone-800 border-2 border-cyan-400 mx-auto mb-2 relative overflow-hidden">
              <div className="absolute right-0 top-0 w-6 h-12 bg-amber-300 rounded-r-full" />
            </div>
            <span className="font-bold text-red-600 block text-sm">2. İlk Dördün</span>
            <span className="text-stone-900 font-medium mt-1 block">"D" harfi şeklinde aydınlık</span>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <div className="w-12 h-12 rounded-full bg-amber-200 border-2 border-amber-400 shadow-xs mx-auto mb-2" />
            <span className="font-bold text-red-600 block text-sm">3. Dolunay</span>
            <span className="text-stone-900 font-medium mt-1 block">Semada tam nur aynası</span>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <div className="w-12 h-12 rounded-full bg-stone-800 border-2 border-cyan-400 mx-auto mb-2 relative overflow-hidden">
              <div className="absolute left-0 top-0 w-6 h-12 bg-amber-300 rounded-l-full" />
            </div>
            <span className="font-bold text-red-600 block text-sm">4. Son Dördün</span>
            <span className="text-stone-900 font-medium mt-1 block">Ters "D" harfi görünümü</span>
          </div>
        </div>
      </div>
    );
  }

  // 5-u1-c3: Dünya ve Komşuları
  if (topicId.includes('5-u1-c3') || topicId.includes('dunya-ve-komsulari')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Globe className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Güneş, Dünya ve Ay'ın Dönme-Dolanma Uyumu
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            5. Sınıf • 1. Ünite / 3. Bölüm
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1.5 text-sm">Güneş (Merkez Kandil)</strong>
            <p className="text-stone-900 leading-relaxed font-normal">
              Kendi ekseni etrafında batıdan doğuya (saat yönünün tersine) yaklaşık 25 günde döner.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1.5 text-sm">Dünya (Beşik)</strong>
            <p className="text-stone-900 leading-relaxed font-normal">
              Kendi ekseninde 24 saatte dönerek gece-gündüzü; Güneş etrafında 365 gün 6 saatte dolanarak mevsimleri meydana getirir.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1.5 text-sm">Ay (Gece Lambası)</strong>
            <p className="text-stone-900 leading-relaxed font-normal">
              Dönme ve dolanma süresi eşit (27.3 gün) takdir edildiği için Dünya'dan bakıldığında daima aynı nuranî yüzü görünür.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 5-u2-c1: Kuvvet ve Dinamometre
  if (topicId.includes('5-u2-c1') || topicId.includes('kuvvet-ve-olculmesi')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Scale className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Kuvvetin Ölçülmesi: Dinamometre ve Esneklik
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            5. Sınıf • 2. Ünite / 1. Bölüm
          </span>
        </div>
        <div className="grid md:grid-cols-2 gap-4 text-xs items-center">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 flex items-center justify-around shadow-xs">
            <div className="flex flex-col items-center">
              <span className="text-xs text-stone-600 mb-1 font-semibold">Yüksüz Yay</span>
              <div className="w-4 h-16 border-2 border-cyan-500 border-dashed rounded-full" />
              <span className="text-xs font-mono mt-1 text-stone-900 font-bold">0 N (0 cm)</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-xs text-stone-600 mb-1 font-semibold">10 N Yük</span>
              <div className="w-4 h-24 border-2 border-amber-500 rounded-full" />
              <span className="text-xs font-mono mt-1 text-stone-900 font-bold">10 N (1 cm)</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-xs text-stone-600 mb-1 font-semibold">20 N Yük</span>
              <div className="w-4 h-32 border-2 border-red-500 rounded-full" />
              <span className="text-xs font-mono mt-1 text-stone-900 font-bold">20 N (2 cm)</span>
            </div>
          </div>
          <div className="space-y-2.5 text-stone-900">
            <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
              <strong className="text-red-600 block mb-1 text-sm">Birim:</strong>
              Kuvvet birimi <strong>Newton (N)</strong>'dur. Dinamometre içindeki sarmal yayın esneklik özelliğiyle ölçüm yapılır.
            </div>
            <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
              <strong className="text-red-600 block mb-1 text-sm">Çalışma İlkesi:</strong>
              Esneklik sınırları aşılmadığı sürece uygulanan kuvvet arttıkça yayın uzama miktarı aynı oranda artar.
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 5-u2-c2: Kütle ve Ağırlık
  if (topicId.includes('5-u2-c2') || topicId.includes('kutle-ve-agirlik')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Compass className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Kütle ile Ağırlık Arasındaki Fark
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            5. Sınıf • 2. Ünite / 2. Bölüm
          </span>
        </div>
        <div className="grid md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 text-sm block mb-2 font-bold">Kütle (Madde Miktarı)</strong>
            <ul className="space-y-1.5 text-stone-900 font-normal">
              <li>• <strong>Eşit kollu terazi</strong> ile ölçülür.</li>
              <li>• Birimi <strong>kilogram (kg)</strong> veya <strong>gram (g)</strong>'dır.</li>
              <li>• Evrenin hiçbir yerinde değişmez (Dünya'da 60 kg = Ay'da 60 kg).</li>
            </ul>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 text-sm block mb-2 font-bold">Ağırlık (Yerçekimi Kuvveti)</strong>
            <ul className="space-y-1.5 text-stone-900 font-normal">
              <li>• <strong>Dinamometre</strong> ile ölçülür, birimi <strong>Newton (N)</strong>'dur.</li>
              <li>• Bulunulan gök cisminin yerçekimi kuvvetine bağlı olarak değişir.</li>
              <li>• Ay'daki ağırlık, Dünya'dakinin yaklaşık 1/6'sı kadardır (600 N ➔ 100 N).</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // 5-u2-c3: Sürtünme Kuvveti
  if (topicId.includes('5-u2-c3') || topicId.includes('surtunme')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Sürtünme Kuvveti ve Ortam Dirençleri
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            5. Sınıf • 2. Ünite / 3. Bölüm
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Katı Yüzeylerde</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Pürüzlü yüzeylerde (zımpara, toprak) sürtünme çok; pürüzsüz yüzeylerde (buz, cam) azdır.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Hava Direnci</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Paraşütçülerin emniyetle yere süzülmesini sağlayan, havada harekete karşı koyan frenleme nizamıdır.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Su Direnci</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Balıkların ve gemilerin sivri burunlu (aerodinamik) yapısı, suyun sürtünme direncini en aza indirir.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 5-u3-c1: Hücre ve Organelleri
  if (topicId.includes('5-u3-c1') || topicId.includes('hucre')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Hücrenin Temel Kısımları ve Organeller
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            5. Sınıf • 3. Ünite / 1. Bölüm
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">1. Hücre Zarı</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Canlı, esnek ve seçici geçirgendir; hücreye neyin girip çıkacağını kontrol eden şuurlu bir gümrük kapısıdır.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">2. Sitoplazma & Organeller</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Mitokondri (enerji santrali), ribozom (protein fabrikası), kloroplast (fotosentez) organellerini barındırır.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">3. Çekirdek</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Hücrenin yönetim ve kalıtım merkezidir; milyarlarca harflik hayat yazılımı olan DNA burada muhafaza edilir.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 5-u3-c2: Destek ve Hareket Sistemi
  if (topicId.includes('5-u3-c2') || topicId.includes('destek-ve-hareket')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Destek ve Hareket Sistemi: Kemik, Eklem ve Kas
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            5. Sınıf • 3. Ünite / 2. Bölüm
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Kemikler (İskelet)</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Uzun, kısa ve yassı kemikler; vücuda diklik verir, iç organları muhafaza eder ve mineral depolar.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Eklemler</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Oynar (kol, bacak), yarı oynar (omurga) ve oynamaz (kafatası) eklemlerle kusursuz esneklik sağlanır.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Kaslar</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Çizgili kas (istemli), düz kas (istemsiz çalışan iç organlar) ve kalp kası ile mükemmel kinetik ahenk kurulur.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 5-u4: Işığın Yayılması, Maddeyle Etkileşimi, Tam Gölge
  if (topicId.includes('5-u4')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Eye className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Işığın Yayılması, Maddeyle Etkileşimi ve Tam Gölge
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            5. Sınıf • 4. Ünite
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">1. Saydam Maddeler</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Işığı tamamen geçirir; arkasındaki cisim net görülür (Cam, temiz su, hava).
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">2. Yarı Saydam Maddeler</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Işığın bir kısmını geçirir; arkasındaki cisim bulanık görülür (Buzlu cam, yağlı kağıt).
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">3. Opak Cisim & Tam Gölge</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Işığı hiç geçirmez. Cisim ışık kaynağına yaklaştıkça perdedeki tam gölgenin alanı büyür.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 5-u5: Maddenin Doğası (Tanecikli Yapı, Isı, Sıcaklık, Hâl Değişimi)
  if (topicId.includes('5-u5')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Thermometer className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Maddenin Tanecikli Hâlleri ve Isı-Sıcaklık Dengesi
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            5. Sınıf • 5. Ünite
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Katı Hâl</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Tanecikler arası boşluk yok denecek kadar azdır; sadece titreşim hareketi yapar ve belirli bir şekli vardır.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Sıvı Hâl</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Titreşim ve öteleme (kayma) hareketi yapar; akışkandır ve bulunduğu kabın şeklini alır.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Gaz Hâl</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Titreşim, öteleme ve dönme hareketi yapar; tanecikler arası boşluk çok fazladır ve serbestçe yayılır.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 5-u6: Elektrik Devre Elemanları
  if (topicId.includes('5-u6')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Basit Elektrik Devresi ve Sembollerle Gösterim
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            5. Sınıf • 6. Ünite
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center text-xs">
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <span className="font-mono text-base text-red-600 font-bold block">─( X )─</span>
            <span className="font-bold text-stone-900 block mt-1">Ampul</span>
            <span className="text-stone-700 text-xs">Elektriği ışığa çevirir</span>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <span className="font-mono text-base text-red-600 font-bold block">─[+ ▏-]─</span>
            <span className="font-bold text-stone-900 block mt-1">Pil</span>
            <span className="text-stone-700 text-xs">Enerji kaynağıdır</span>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <span className="font-mono text-base text-red-600 font-bold block">─/ ─</span>
            <span className="font-bold text-stone-900 block mt-1">Açık Anahtar</span>
            <span className="text-stone-700 text-xs">Akımı keser</span>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <span className="font-mono text-base text-red-600 font-bold block">─────</span>
            <span className="font-bold text-stone-900 block mt-1">İletken Tel</span>
            <span className="text-stone-700 text-xs">Elektrik akımını taşır</span>
          </div>
        </div>
      </div>
    );
  }

  // 5-u7: Geri Dönüşüm
  return (
    <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
      <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
        <div className="flex items-center gap-2">
          <Recycle className="w-6 h-6 text-red-600" />
          <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
            Sıfır Atık, İsrafsızlık ve Geri Dönüşüm
          </span>
        </div>
        <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
          5. Sınıf • 7. Ünite
        </span>
      </div>
      <div className="grid md:grid-cols-3 gap-3.5 text-xs">
        <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
          <strong className="text-red-600 block mb-1 text-sm font-bold">Mavi Kutu: Kağıt</strong>
          <p className="text-stone-900 font-normal leading-relaxed">
            1 ton kullanılmış kağıdın geri kazanılması 17 yetişkin ağacın kesilmesini önler; tabiat korunur.
          </p>
        </div>
        <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
          <strong className="text-red-600 block mb-1 text-sm font-bold">Sarı Kutu: Plastik & Metal</strong>
          <p className="text-stone-900 font-normal leading-relaxed">
            Petrol ve cevher tasarrufu sağlayarak denizlerin ve toprağın zehirlenmesini engeller.
          </p>
        </div>
        <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
          <strong className="text-red-600 block mb-1 text-sm font-bold">Yeşil Kutu: Cam</strong>
          <p className="text-stone-900 font-normal leading-relaxed">
            Kalitesinden hiçbir şey kaybetmeden sonsuz kez eritilip yeniden kullanılabilen saf bir nimettir.
          </p>
        </div>
      </div>
    </div>
  );
};
