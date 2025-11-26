
import Image from "next/image";
import Link from "next/link";

export default function Markalarimiz() {
  // Brand logos array with actual logo files and website links
  const brands = [
  { name: "Tillet", logo: "/images/Marka_Logoları/1.png", website: "https://www.tillett.co.uk" },
  { name: "Motec", logo: "/images/Marka_Logoları/2.png", website: "https://www.motec.com" },
  { name: "K&N", logo: "/images/Marka_Logoları/3.png", website: "https://www.knfilters.com" },
  { name: "PRT Gauges", logo: "/images/Marka_Logoları/4.png", website: "https://www.prtgauges.com" },
  { name: "Funk Motorsport", logo: "/images/Marka_Logoları/5.png", website: "https://www.funkmotorsport.com" },
  { name: "AEM", logo: "/images/Marka_Logoları/6.png", website: "https://www.aemelectronics.com" },
  { name: "Mishimoto", logo: "/images/Marka_Logoları/7.png", website: "https://www.mishimoto.com" },
  { name: "KW", logo: "/images/Marka_Logoları/8.png", website: "https://www.kwsuspensions.com" },
  { name: "ST Suspensions", logo: "/images/Marka_Logoları/9.png", website: "https://www.st-suspensions.com" },
  { name: "Vogtland", logo: "/images/Marka_Logoları/10.png", website: "https://www.vogtland.com" },
  { name: "Öhlins", logo: "/images/Marka_Logoları/11.png", website: "https://www.ohlins.com" },
  { name: "Bilstein", logo: "/images/Marka_Logoları/12.png", website: "https://bilstein.com/en/" },
  { name: "ECU Master", logo: "/images/Marka_Logoları/16.png", website: "https://www.ecumaster.com" },
  { name: "Pagid Racing", logo: "/images/Marka_Logoları/13.png", website: "https://www.pagidracing.com" },
  { name: "Forge Motorsport", logo: "/images/Marka_Logoları/14.png", website: "https://www.forgemotorsport.com" },
  { name: "Eibach Motorsport", logo: "/images/Marka_Logoları/15.png", website: "https://www.eibach.com" },
  { name: "HG Motorsport", logo: "/images/Marka_Logoları/17.png", website: "https://www.hg-motorsport.de" },
  
];

  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <div className="flex items-center justify-center space-x-4 mb-6">
                <div className="w-20 h-14 flex items-center justify-center">
                  <Image
                    src="/images/trackdynamics_logo/TrackDynamics_Wallpaper_PC_4 - Kopya.pdf.png"
                    alt="TrackDynamics Logo"
                    width={80}
                    height={56}
                    className="max-w-full max-h-full object-contain filter brightness-110 contrast-110"
                  />
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold">
                <span className="text-white">MARKALARIMIZ</span>
              </h1>
            </div>
            <p className="text-xl text-gray-300 leading-relaxed">
              Dünyanın en prestijli otomotiv markalarıyla çalışıyor, 
              sadece en kaliteli ve güvenilir ürünleri müşterilerimize sunuyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-gray-800 rounded-lg p-6 text-center">
              <div className="w-16 h-16 bg-red-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Performans Markaları</h3>
              <p className="text-gray-400 text-sm">
                Motor güçlendirme ve performans artırıcı parçalar için dünya çapında tanınan markalar
              </p>
            </div>

            <div className="bg-gray-800 rounded-lg p-6 text-center">
              <div className="w-16 h-16 bg-red-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fren Sistemi Markaları</h3>
              <p className="text-gray-400 text-sm">
                Güvenlik ve performans odaklı fren sistemi üreticileri
              </p>
            </div>

            <div className="bg-gray-800 rounded-lg p-6 text-center">
              <div className="w-16 h-16 bg-red-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Süspansiyon Markaları</h3>
              <p className="text-gray-400 text-sm">
                Profesyonel süspansiyon sistemleri ve amortisör üreticileri
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Logos Grid */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="text-white">ÇALIŞTIĞIMIZ MARKALAR</span>
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8">
            {brands.map((brand, index) => (
              <a
                key={index}
                href={brand.website}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors duration-300 flex items-center justify-center min-h-[120px] group block"
              >
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Image
                      src={brand.logo}
                      alt={brand.name}
                      width={80}
                      height={80}
                      className="max-w-full max-h-full object-contain group-hover:scale-110 transition-all duration-300"
                    />
                  </div>
                  <p className="text-sm text-gray-300 font-medium group-hover:text-white transition-colors">{brand.name}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">
                <span className="text-red-500">MARKA ORTAKLIKLARIMIZ</span>
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <p>
                  TrackDynamics olarak, dünya çapında tanınan otomotiv markalarıyla 
                  güçlü ortaklıklar kurmuş bulunuyoruz. Bu ortaklıklar sayesinde, 
                  müşterilerimize en kaliteli ve güncel ürünleri sunabiliyoruz.
                </p>
                <p>
                  Her marka partnerimiz, kendi alanında uzmanlaşmış ve sektörde 
                  lider konumda olan firmalardır. Bu sayede ürün yelpazemizde 
                  geniş bir çeşitlilik ve en yüksek kalite standartlarını garanti ediyoruz.
                </p>
                <div className="bg-gray-800 rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-4 text-red-500">Ortaklık Avantajları</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-center">
                      <svg className="w-5 h-5 text-red-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Orijinal parça garantisi
                    </li>
                    <li className="flex items-center">
                      <svg className="w-5 h-5 text-red-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Hızlı teslimat seçenekleri
                    </li>
                    <li className="flex items-center">
                      <svg className="w-5 h-5 text-red-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Teknik destek ve danışmanlık
                    </li>
                    <li className="flex items-center">
                      <svg className="w-5 h-5 text-red-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Rekabetçi fiyatlar
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-800 rounded-lg p-8">
              <h3 className="text-2xl font-semibold mb-6 text-center">Marka Kategorileri</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                  <span className="font-medium">Performans Parçaları</span>
                  <span className="text-red-500 font-bold">15+ Marka</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                  <span className="font-medium">Fren Sistemleri</span>
                  <span className="text-red-500 font-bold">12+ Marka</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                  <span className="font-medium">Süspansiyon</span>
                  <span className="text-red-500 font-bold">10+ Marka</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                  <span className="font-medium">Aydınlatma</span>
                  <span className="text-red-500 font-bold">8+ Marka</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                  <span className="font-medium">İç Donanım</span>
                  <span className="text-red-500 font-bold">20+ Marka</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                  <span className="font-medium">Dış Görünüm</span>
                  <span className="text-red-500 font-bold">25+ Marka</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-red-500">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-8">MARKA ÜRÜNLERİMİZİ KEŞFEDİN</h2>
       <p className="text-xl mb-12 max-w-2xl mx-auto">
      Hangi marka olursa olsun, size en uygun ürünü bulmanızda yardımcı oluyoruz. 
      Uzman ekibimizle iletişime geçin.
      </p>
      <div className="flex flex-col sm:flex-row gap-6 justify-center">
      <button className="bg-white text-red-500 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
        ÜRÜN KATALOGU
      </button>

      {/* 🔻 "TEKLİF AL" butonu iletişim sayfasına yönlendiriyor */}
      <Link href="/iletisim">
        <button className="border-2 border-white text-white hover:bg-white hover:text-red-500 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
          TEKLİF AL
        </button>
      </Link>
    </div>
  </div>
  </section>
    </div>
  );
}
