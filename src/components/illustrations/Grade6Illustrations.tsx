import React from 'react';
import { 
  Sun, 
  Compass, 
  Activity, 
  Leaf, 
  Zap, 
  Eye, 
  Thermometer, 
  TreePine,
  Sparkles
} from 'lucide-react';

interface IllustrationProps {
  topicId: string;
  title?: string;
}

export const Grade6Illustration: React.FC<IllustrationProps> = ({ topicId }) => {
  // 6-u1-c1: Güneş Sistemi
  if (topicId.includes('6-u1-c1') || topicId.includes('gunes-sistemi')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Sun className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Güneş Sistemi: Gezegenler ve Yörünge İntizamı
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            6. Sınıf • 1. Ünite / 1. Bölüm
          </span>
        </div>
        <div className="space-y-3 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1.5 text-sm font-bold">1. İç (Karasal) Gezegenler:</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              <strong>Merkür ➔ Venüs ➔ Dünya ➔ Mars.</strong> Güneş'e yakın, katı kayaç ve metal yüzeyli, halkasız ve yoğun gezegenlerdir.
            </p>
          </div>
          <div className="p-2.5 bg-cyan-100/70 rounded-lg text-center text-xs text-stone-900 font-bold border border-cyan-300">
            ★ ASTEROİD KUŞAĞI: Mars ile Jüpiter arasındaki ilahî sınır ve koruma kalkanı ★
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1.5 text-sm font-bold">2. Dış (Gazsal) Gezegenler:</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              <strong>Jüpiter ➔ Satürn ➔ Uranüs ➔ Neptün.</strong> Devasa gaz kütleleri, çok sayıda uyduları ve halkalarıyla Güneş Sistemi'nin dev koruyucularıdır.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 6-u1-c2: Güneş ve Ay Tutulmaları
  if (topicId.includes('6-u1-c2') || topicId.includes('tutulmalar')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Güneş ve Ay Tutulması Modeli
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            6. Sınıf • 1. Ünite / 2. Bölüm
          </span>
        </div>
        <div className="grid md:grid-cols-2 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-2 text-sm font-bold">Güneş Tutulması (Yeni Ay Evresi)</strong>
            <div className="font-mono text-xs text-stone-950 bg-cyan-50 p-2.5 rounded-lg border border-cyan-200 mb-2 font-bold">
              GÜNEŞ ────► [AY] ────► DÜNYA
            </div>
            <p className="text-stone-900 font-normal leading-relaxed">
              Ay, Güneş ile Dünya arasına girer. Gündüz vakti belirli bir bölgede Güneş ışığı kesilir ve tam gölge oluşur.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-2 text-sm font-bold">Ay Tutulması (Dolunay Evresi)</strong>
            <div className="font-mono text-xs text-stone-950 bg-cyan-50 p-2.5 rounded-lg border border-cyan-200 mb-2 font-bold">
              GÜNEŞ ────► [DÜNYA] ────► AY
            </div>
            <p className="text-stone-900 font-normal leading-relaxed">
              Dünya, Güneş ile Ay arasına girer. Dünya'nın gölgesi Ay'ın üzerine düşer ve Ay kızıl-bakır rengine bürünür.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 6-u2-c1: Bileşke Kuvvet
  if (topicId.includes('6-u2-c1') || topicId.includes('bileske-kuvvet')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Compass className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Bileşke Kuvvet (Net Kuvvet R) ve Denge
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            6. Sınıf • 2. Ünite / 1. Bölüm
          </span>
        </div>
        <div className="grid md:grid-cols-2 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1.5 text-sm font-bold">1. Aynı Yönlü Kuvvetler (Toplanır):</strong>
            <div className="font-mono text-xs bg-cyan-50 p-2.5 rounded-lg text-stone-900 font-bold border border-cyan-200 mb-1.5">
              F₁ = 10 N (Doğu) + F₂ = 15 N (Doğu) ➔ R = 25 N (Doğu)
            </div>
            <p className="text-stone-900 font-normal">Kuvvetler birbirine destek vererek hareketi hızlandırır.</p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1.5 text-sm font-bold">2. Zıt Yönlü Kuvvetler (Çıkarılır):</strong>
            <div className="font-mono text-xs bg-cyan-50 p-2.5 rounded-lg text-stone-900 font-bold border border-cyan-200 mb-1.5">
              F₁ = 30 N (Doğu) - F₂ = 10 N (Batı) ➔ R = 20 N (Doğu)
            </div>
            <p className="text-stone-900 font-normal">Büyük kuvvet yönünde net hareket gerçekleşir.</p>
          </div>
        </div>
        <div className="mt-3 p-2.5 bg-white rounded-xl border border-cyan-200 text-xs text-stone-900 text-center font-medium">
          Net kuvvet sıfır ise (<strong>R = 0</strong>), cisim <strong>dengelenmiş kuvvetler</strong> etkisindedir (duruyorsa durur, hareketliyse sabit süratle gider).
        </div>
      </div>
    );
  }

  // 6-u2-c2: Sabit Süratli Hareket
  if (topicId.includes('6-u2-c2') || topicId.includes('sabit-suratli-hareket')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Sabit Süratli Hareket ve Yol-Zaman Grafiği
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            6. Sınıf • 2. Ünite / 2. Bölüm
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 text-center shadow-xs">
            <span className="text-xs text-stone-600 block mb-1 font-semibold">Temel Formül:</span>
            <div className="text-xl font-bold text-red-600 font-mono my-1">v = x / t</div>
            <span className="text-xs text-stone-900 font-medium">Sürat = Alınan Yol / Zaman</span>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 md:col-span-2 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Eşit Zaman Aralıklarında Eşit Yol Alma:</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Bir araç her 1 saniyede 10 metre yol alıyorsa sürati 10 m/s'dir. Yol-zaman grafiği sıfırdan başlayan düzgün eğimli doğrusal bir çizgidir.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 6-u3-c1: Çiçek ve Üreme
  if (topicId.includes('6-u3-c1') || topicId.includes('ureme-buyume-gelisme')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Çiçeğin Kısımları ve Tozlaşma Sanatı
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            6. Sınıf • 3. Ünite / 1. Bölüm
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">1. Taç Yaprak</strong>
            <p className="text-stone-900 font-normal">Renkli ve kokuludur; böcekleri tozlaşmaya davet eder.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">2. Çanak Yaprak</strong>
            <p className="text-stone-900 font-normal">Yeşil renkli yapraktır; tomurcukken çiçeği dış darbelerden korur.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">3. Erkek Organ</strong>
            <p className="text-stone-900 font-normal">Başçık ve sapçıktan oluşur; polen taneciklerini üretir.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">4. Dişi Organ</strong>
            <p className="text-stone-900 font-normal">Tepecik, dişicik borusu ve tohum taslağını taşıyan yumurtalıktır.</p>
          </div>
        </div>
      </div>
    );
  }

  // 6-u3-c2: Denetleyici ve Düzenleyici Sistemler
  if (topicId.includes('6-u3-c2') || topicId.includes('denetleyici-ve-duzenleyici-sistemler')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Merkezi Sinir Sistemi ve İç Salgı Bezleri
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            6. Sınıf • 3. Ünite / 2. Bölüm
          </span>
        </div>
        <div className="grid md:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Beyin</strong>
            <p className="text-stone-900 font-normal">Öğrenme, hafıza, duyu organlarının yönetimi ve istemli hareketler.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Beyincik</strong>
            <p className="text-stone-900 font-normal">İç kulaktaki yarım daire kanallarıyla birlikte vücudun dengesini sağlar.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Omurilik Soğanı</strong>
            <p className="text-stone-900 font-normal">Solunum, dolaşım, yutma ve öksürme gibi hayati istemsiz refleksler.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Omurilik</strong>
            <p className="text-stone-900 font-normal">Ani koruyucu refleksler (eline iğne batınca çekme) ve sinir iletim hattı.</p>
          </div>
        </div>
      </div>
    );
  }

  // 6-u4: Işığın Yansıması & Aynalar
  if (topicId.includes('6-u4')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Eye className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Işığın Yansıması ve Ayna Çeşitleri
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            6. Sınıf • 4. Ünite
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Düz Ayna</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Görüntü cisimle aynı boyda, düz ve simetriktir; boy aynalarında ve evlerde kullanılır.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Çukur Ayna</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Işığı bir noktada (odak) toplar; cisim yaklaştıkça devasa ve ayrıntılı görüntü verir (Diş hekimi aynası, teleskop).
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">Tümsek Ayna</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Işığı dağıtır; görüntüyü küçülterek geniş bir görüş açısı sunar (Araç yan aynaları, kavşak emniyet aynaları).
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 6-u5: Yoğunluk ve Hâl Değişimi
  if (topicId.includes('6-u5')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Thermometer className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Yoğunluk (d = m / V) ve Suyun Eşsiz Hikmeti
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            6. Sınıf • 5. Ünite
          </span>
        </div>
        <div className="grid md:grid-cols-2 gap-3.5 text-xs">
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1.5 text-sm font-bold">Sıvı Kulesi İlkesi:</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Birbirine karışmayan sıvılardan yoğunluğu büyük olan daima en dipte, yoğunluğu küçük olan en üstte yer alır.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1.5 text-sm font-bold">Suyun +4 °C Anomalisi:</strong>
            <p className="text-stone-900 font-normal leading-relaxed">
              Su donarken genleşir ve yoğunluğu düşer (Buz d = 0.9 g/cm³). Bu sayede göller üstten donar ve altındaki su canlıları hayatta kalır.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 6-u6: Elektriğin İletimi & Direnç
  if (topicId.includes('6-u6')) {
    return (
      <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
        <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-red-600" />
            <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
              Elektriksel Direnç ve Bağlı Olduğu Faktörler
            </span>
          </div>
          <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
            6. Sınıf • 6. Ünite
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">1. İletkenin Boyu (L)</strong>
            <p className="text-stone-900 font-normal">Tel uzadıkça direnç artar; ampul parlaklığı azalır.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">2. Kesit Alanı (S)</strong>
            <p className="text-stone-900 font-normal">Tel kalınlaştıkça direnç azalır; elektronlar rahat geçer, parlaklık artar.</p>
          </div>
          <div className="p-3 bg-white rounded-xl border border-cyan-200 shadow-xs">
            <strong className="text-red-600 block mb-1 text-sm font-bold">3. İletkenin Cinsi</strong>
            <p className="text-stone-900 font-normal">Gümüş ve bakırın direnci düşük; tungsten ve demirin direnci yüksektir.</p>
          </div>
        </div>
      </div>
    );
  }

  // 6-u7: Biyoçeşitlilik ve İnsan-Çevre
  return (
    <div className="w-full bg-[#e8f7f9] rounded-2xl p-5 text-stone-900 border-2 border-cyan-200 shadow-sm">
      <div className="flex items-center justify-between mb-4 border-b border-cyan-200 pb-3">
        <div className="flex items-center gap-2">
          <TreePine className="w-6 h-6 text-red-600" />
          <span className="font-serif font-bold text-red-600 text-base sm:text-lg">
            Biyoçeşitlilik ve Ekolojik Denge Emaneti
          </span>
        </div>
        <span className="text-xs bg-cyan-100 text-cyan-900 px-3 py-1 rounded-full border border-cyan-300 font-semibold">
          6. Sınıf • 7. Ünite
        </span>
      </div>
      <div className="grid md:grid-cols-2 gap-3.5 text-xs">
        <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
          <strong className="text-red-600 block mb-1.5 text-sm font-bold">Yeryüzü Canlılık Mozaiği:</strong>
          <p className="text-stone-900 font-normal leading-relaxed">
            Tür zenginliği ekosistemin dengesini ve direncini korur; hiçbir canlı başıboş veya gereksiz yaratılmamıştır.
          </p>
        </div>
        <div className="p-4 bg-white rounded-xl border border-cyan-200 shadow-xs">
          <strong className="text-red-600 block mb-1.5 text-sm font-bold">Emanete Sadakat & Koruma:</strong>
          <p className="text-stone-900 font-normal leading-relaxed">
            Hava, su ve toprağı kirletmemek; nesli tükenmekte olan canlıları korumak insanlığın yaratılış vazifesidir.
          </p>
        </div>
      </div>
    </div>
  );
};
