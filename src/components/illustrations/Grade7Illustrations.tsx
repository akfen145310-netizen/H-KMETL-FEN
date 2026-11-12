import React from 'react';
import { 
  Rocket, 
  Scale, 
  HeartPulse, 
  Eye, 
  Atom, 
  Zap, 
  Leaf 
} from 'lucide-react';

interface IllustrationProps {
  topicId: string;
  title?: string;
}

export const Grade7Illustration: React.FC<IllustrationProps> = ({ topicId }) => {
  // 7-u1: Uzay Çağı
  if (topicId.includes('7-u1')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Rocket className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Uzay Araştırmaları ve Kozmik Manzara
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            7. Sınıf • 1. Ünite
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Milli Uydularımız</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Türksat haberleşme uyduları, Göktürk ve İMECE yer gözlem uyduları; uzaydaki bağımsızlık nöbetçilerimizdir.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Yıldızların Yaşam Döngüsü</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Bulutsu (Nebula) ➔ Küçük Yıldız ➔ Kızıl Dev ➔ Beyaz Cüce veya Büyük Yıldız ➔ Süpernova ➔ Kara Delik.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Samanyolu Galaksisi</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Avcı (Orion) kolunda milyarlarca yıldızın sarmal kollar halinde kusursuz bir intizamla tavaf ettiği devasa ada.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 7-u2: Kuvvet ve Enerji
  if (topicId.includes('7-u2')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Scale className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Kuvvet, İş ve Mekanik Enerjinin Korunumu
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            7. Sınıf • 2. Ünite
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Fiziksel İş (W = F · x)</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Uygulanan kuvvet doğrultusunda yer değiştirme varsa iş yapılmıştır (Birimi Joule).
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Kinetik Enerji</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Hareket eden cisimlerin enerjisidir; cismin kütlesi ve süratinin karesiyle doğru orantılıdır.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Potansiyel Enerji</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Yükseklikle depolanan çekim potansiyel enerjisi ve gerilmiş yaydaki esneklik enerjisidir; birbirine tam dönüşür.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 7-u3: Vücudumuzdaki Sistemler (Sindirim, Dolaşım, Solunum, Boşaltım)
  if (topicId.includes('7-u3')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <HeartPulse className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Vücudumuzdaki Muazzam Sistemler
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            7. Sınıf • 3. Ünite
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">1. Sindirim</strong>
            <p className="text-stone-900 font-normal">Mide ve ince bağırsak villusları ile besinlerin kana emilmesi.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">2. Dolaşım</strong>
            <p className="text-stone-900 font-normal">Kalbin 4 odacığı, küçük kan dolaşımı (temizleme) ve büyük dolaşım.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">3. Solunum</strong>
            <p className="text-stone-900 font-normal">Akciğer alveollerinde O₂ alınıp CO₂ verilmesi ve diyafram hareketi.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">4. Boşaltım</strong>
            <p className="text-stone-900 font-normal">Böbrek nefronlarında kanın her saniye süzülüp zararlı atıklardan arınması.</p>
          </div>
        </div>
      </div>
    );
  }

  // 7-u4: Işığın Kırılması ve Mercekler
  if (topicId.includes('7-u4')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Eye className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Işığın Kırılması ve Mercekler
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            7. Sınıf • 4. Ünite
          </span>
        </div>
        <div className="grid md:grid-cols-2 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1.5 text-sm font-bold">İnce Kenarlı (Yakınsak) Mercek:</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Kenarları ortasına göre incedir. Işığı odakta (F) toplar. Hipermetrop (yakını net görememe) göz kusurunu düzeltir.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1.5 text-sm font-bold">Kalın Kenarlı (Iraksak) Mercek:</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Kenarları ortasına göre kalındır. Gelen ışığı dağıtır. Miyop (uzağı net görememe) göz kusurunu düzeltir.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 7-u5: Maddenin Doğasına Yolculuk (Atom, Saf Madde, Karışımlar)
  if (topicId.includes('7-u5')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Atom className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Atomun Yapısı, Saf Maddeler ve Karışımlar
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            7. Sınıf • 5. Ünite
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Atom Parçacıkları</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Çekirdekte Proton (+) ve Nötron (0); katmanlarda ışık hızında dönen Elektron (-).
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Element ve Bileşik</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Aynı cins atomlar element (O, Fe); farklı cins atomların kimyasal bağı bileşiktir (H₂O).
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Karışımları Ayırma</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Buharlaştırma, ayrımsal damıtma ve yoğunluk farkı gibi fiziksel yöntemlerle ayrıştırılır.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 7-u6: Elektriklenme
  if (topicId.includes('7-u6')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Elektrik Yükleri ve Elektroskop
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            7. Sınıf • 6. Ünite
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Sürtünme ile</strong>
            <p className="text-stone-900 font-normal">Ebonit çubuk yüne sürtülürse (-), cam çubuk ipeğe sürtülürse (+) yüklenir.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Dokunma ile</strong>
            <p className="text-stone-900 font-normal">Toplam elektrik yükü cisimlerin kapasitelerine (yarıçaplarına) göre paylaşılır.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Elektroskop</strong>
            <p className="text-stone-900 font-normal">Cismin yüklü olup olmadığını ve yük işaretini altın yaprakların açılmasıyla gösterir.</p>
          </div>
        </div>
      </div>
    );
  }

  // 7-u7: Besin Zinciri ve Sürdürülebilirlik
  return (
    <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
      <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
        <div className="flex items-center gap-2">
          <Leaf className="w-6 h-6 text-red-600" />
          <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
            Besin Zinciri ve Ekolojik Enerji Piramidi
          </span>
        </div>
        <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
          7. Sınıf • 7. Ünite
        </span>
      </div>
      <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs text-xs">
        <div className="font-mono text-center text-stone-900 font-bold py-2 bg-cyan-100/60 rounded-lg mb-2 text-xs border border-cyan-200">
          [ÜRETİCİLER: Yeşil Bitkiler] ➔ [1. TÜKETİCİ: Çekirge] ➔ [2. TÜKETİCİ: Kurbağa] ➔ [3. TÜKETİCİ: Yılan]
        </div>
        <p className="text-stone-900 font-normal text-center">
          Piramidin tabanından tepesine çıkıldıkça: <strong>Aktarılan enerji azalır (%10 kuralı)</strong>, biyokütle azalır, zehirli madde birikimi artar.
        </p>
      </div>
    </div>
  );
};
