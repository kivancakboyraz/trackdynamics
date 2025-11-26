import Image from "next/image";

export default function Hakkimizda() {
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
                    src="/images/trackdynamics_logo/Post.png"
                    alt="TrackDynamics Logo"
                    width={80}
                    height={56}
                    className="max-w-full max-h-full object-contain filter brightness-110 contrast-110"
                  />
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold">
                <span className="text-white">HAKKIMIZDA</span>
              </h1>
            </div>
            <p className="text-xl text-gray-300 leading-relaxed">
              TrackDynamics olarak, otomotiv sektöründe kalite ve güvenilirlik konusunda 
              öncü bir firma olmaktan gurur duyuyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">
                <span className="text-red-500">HİKAYEMİZ</span>
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <p>
                  TrackDynamics, 2010 yılında otomotiv tutkunları tarafından kurulmuş, 
                  premium araç parçaları konusunda uzmanlaşmış bir firmadır. Misyonumuz, 
                  sürücülere en kaliteli parçaları sunarak onların araçlarını bir üst seviyeye taşımalarını sağlamaktır.
                </p>
                <p>
                  Yıllar içinde edindiğimiz deneyim ve sektördeki güçlü ortaklıklarımız sayesinde, 
                  Türkiye'nin en güvenilir otomotiv parçası tedarikçilerinden biri haline geldik.
                </p>
                <p>
                  Sadece ürün satışı yapmakla kalmıyor, müşterilerimize teknik destek ve 
                  danışmanlık hizmeti de sunuyoruz. Her projenin kendine özel olduğuna inanıyor, 
                  her müşteriye özel çözümler üretiyoruz.
                </p>
              </div>
            </div>
            
            <div className="bg-gray-800 rounded-lg p-8">
              <div className="grid grid-cols-2 gap-8 text-center">
                <div>
                  <div className="text-4xl font-bold text-red-500 mb-2">14+</div>
                  <div className="text-gray-400">Yıllık Deneyim</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-red-500 mb-2">5000+</div>
                  <div className="text-gray-400">Mutlu Müşteri</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-red-500 mb-2">50+</div>
                  <div className="text-gray-400">Marka Partneri</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-red-500 mb-2">10000+</div>
                  <div className="text-gray-400">Ürün Çeşidi</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="text-white">DEĞERLERİMİZ</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4">KALİTE</h3>
              <p className="text-gray-400">
                Sadece en kaliteli ve güvenilir markaların ürünlerini sunuyoruz. 
                Her ürünümüz titizlikle seçilir ve kalite kontrolünden geçer.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4">GÜVENİLİRLİK</h3>
              <p className="text-gray-400">
                Müşterilerimizle kurduğumuz güven ilişkisi bizim için en değerli varlığımızdır. 
                Her zaman şeffaf ve dürüst bir yaklaşım sergileriz.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4">İNOVASYON</h3>
              <p className="text-gray-400">
                Sektördeki yenilikleri takip eder, en son teknoloji ürünleri müşterilerimize sunarız. 
                Sürekli gelişim ve yenilik bizim felsefemizdir.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
<section className="py-20">
  <div className="container mx-auto px-4">
    <h2 className="text-4xl font-bold text-center mb-16">
      <span className="text-red-500">EKİBİMİZ</span>
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {/* CEO */}
      <div className="bg-gray-800 rounded-lg p-6 text-center">
        <div className="w-24 h-24 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold mb-2">Berkin Kıyaker</h3>
        <p className="text-red-500 mb-2">Kurucu & CEO</p>
        <p className="text-gray-400 text-sm">
          Sektörde satış temsilciliği ve takım liderliği geçmişine sahip; genç ama deneyimli bir yönetici.
          TrackDynamics’in vizyonunu satış odaklı büyüme ve müşteri memnuniyetiyle birleştiriyor.
        </p>
      </div>

      {/* CTO */}
      <div className="bg-gray-800 rounded-lg p-6 text-center">
        <div className="w-24 h-24 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold mb-2">Berkay Ertekin</h3>
        <p className="text-red-500 mb-2">CTO</p>
        <p className="text-gray-400 text-sm">
          Genç bir makine mühendisi. Ürün geliştirme, performans parçaları ve süreç optimizasyonunda teknik liderlik sunuyor.
          AR-GE ve entegrasyon projelerinin sorumlusu.
        </p>
      </div>

      {/* HR Lead */}
      <div className="bg-gray-800 rounded-lg p-6 text-center">
        <div className="w-24 h-24 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold mb-2">Samet Bahadır Beta</h3>
        <p className="text-red-500 mb-2">İK Lideri</p>
        <p className="text-gray-400 text-sm">
          Deneyimli insan kaynakları profesyoneli ve hukukçu. Organizasyonel gelişim, işe alım ve uyum süreçlerini yönetiyor;
          ekip kültürünü güçlendiriyor.
        </p>
      </div>
    </div>
  </div>
</section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8 text-black">MİSYONUMUZ</h2>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed text-gray-700">
            Otomotiv tutkunlarının hayallerini gerçekleştirmelerine yardımcı olmak, 
            en kaliteli parçaları en uygun fiyatlarla sunarak sürüş deneyimini 
            bir üst seviyeye taşımak. Her müşterimizin memnuniyeti bizim başarımızdır.
          </p>
        </div>
      </section>
    </div>
  );
}

