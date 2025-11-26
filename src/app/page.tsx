import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background with car image */}
        <div className="absolute inset-0">
        <Image
            src="/images/gecici arac arka plan/535126_sportkar_drift_dyim_1920x1080_(www.GdeFon.ru).jpg"
            alt="Sports Car Background"
            fill
            className="object-cover opacity-20"
          priority
        />
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60"></div>
        </div>
        
        {/* Dynamic decorative elements */}
        <div className="absolute inset-0 opacity-30">
          {/* Decorative dots */}
          <div className="absolute top-20 left-20 w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-32 w-1 h-1 bg-red-500 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute bottom-32 left-40 w-3 h-3 bg-white rounded-full animate-pulse delay-2000"></div>
          <div className="absolute top-60 left-1/3 w-1 h-1 bg-red-500 rounded-full animate-pulse delay-500"></div>
          <div className="absolute bottom-60 right-1/4 w-2 h-2 bg-white rounded-full animate-pulse delay-1500"></div>
        </div>

        {/* Main content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-6xl mx-auto">
            {/* Large text similar to the design */}
            <div className="mb-8">
              <div className="flex items-center justify-center space-x-4 mb-6">
                <div className="w-24 h-16 flex items-center justify-center">
                  <Image
                    src="/images/trackdynamics_logo/Post.png"
                    alt="TrackDynamics Logo"
                    width={192}
                    height={168}
                    className="max-w-full max-h-full object-contain filter brightness-110 contrast-110"
                  />
                </div>
              </div>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-wider">
                <span className="block text-white">TRACK</span>
                <span className="block text-gray-400">DYNAMICS</span>
              </h1>
            </div>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Premium automotive parts and accessories for the ultimate driving experience
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="bg-white hover:bg-gray-200 text-black px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                ÜRÜNLERİMİZİ KEŞFEDİN
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
                BİZE ULAŞIN
              </button>
            </div>
          </div>
        </div>

        {/* Speed stripes decoration */}
        <div className="absolute top-20 right-20 hidden lg:block">
          <div className="space-y-2">
            {[...Array(8)].map((_, i) => (
              <div 
                key={i} 
                className={`h-1 bg-white opacity-${20 + i * 5} transform -skew-x-12`}
                style={{ width: `${100 + i * 20}px` }}
              ></div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            NEDEN <span className="text-white">TRACKDYNAMICS</span>?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4">KALİTELİ PARÇALAR</h3>
              <p className="text-gray-400">
                Sadece en kaliteli ve güvenilir markalardan seçilmiş otomotiv parçaları sunuyoruz.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4">HIZLI TESLİMAT</h3>
              <p className="text-gray-400">
                Siparişlerinizi en kısa sürede, güvenli paketleme ile teslim ediyoruz.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4">UZMAN DESTEK</h3>
              <p className="text-gray-400">
                Deneyimli ekibimiz size doğru parça seçimi konusunda profesyonel destek sağlar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-white">PREMIUM</span> ÜRÜN KATEGORİLERİ
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors">
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Performans Parçaları</h3>
              <p className="text-gray-400 text-sm">Motor güçlendirme ve performans artırıcı parçalar</p>
            </div>

            <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors">
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fren Sistemi</h3>
              <p className="text-gray-400 text-sm">Yüksek performanslı fren diskleri ve balatalar</p>
            </div>

            <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors">
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Süspansiyon</h3>
              <p className="text-gray-400 text-sm">Profesyonel süspansiyon sistemleri ve amortisörler</p>
            </div>

            <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors">
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Aydınlatma</h3>
              <p className="text-gray-400 text-sm">LED farlar ve aydınlatma sistemleri</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
<section className="py-20 bg-white">
  <div className="container mx-auto px-4 text-center">
    <h2 className="text-4xl md:text-5xl font-bold mb-8 text-black">
      HEMEN BAŞLAYIN
    </h2>
    <p className="text-xl mb-12 max-w-2xl mx-auto text-gray-700">
      Aracınız için en uygun parçaları bulun ve sürüş deneyiminizi bir üst seviyeye taşıyın.
    </p>
    <div className="flex flex-col sm:flex-row gap-6 justify-center">
      <button className="bg-black text-white hover:bg-gray-800 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
        ÜRÜN KATALOGU
      </button>

      {/* 🔻 “TEKLİF AL” butonu İletişim sayfasına yönlendiriyor */}
      <Link href="/iletisim">
        <button className="border-2 border-black text-black hover:bg-black hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
          TEKLİF AL
        </button>
      </Link>
    </div>
  </div>
</section>
    </div>
  );
}