import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TrackDynamics - Premium Automotive Parts",
  description:
    "TrackDynamics - Premium automotive parts and accessories supplier. Quality parts for all vehicle types.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

function Header() {
  return (
    <header className="bg-black border-b border-gray-800 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="w-48 h-16 flex items-center justify-center">
              <Image
                src="/images/trackdynamics_logo/Post3.png"
                alt="TrackDynamics Logo"
                width={400}
                height={120}
                priority
                className="object-contain brightness-110 contrast-110"
              />
            </div>
          </div>

          {/* Menü */}
          <nav className="hidden md:flex items-center space-x-8 text-white text-sm lg:text-base">
            <a
              href="/"
              className="hover:text-gray-400 transition-colors font-medium"
            >
              ANA SAYFA
            </a>
            <a
              href="/hakkimizda"
              className="hover:text-gray-400 transition-colors font-medium"
            >
              HAKKIMIZDA
            </a>
            <a
              href="/markalarimiz"
              className="hover:text-gray-400 transition-colors font-medium"
            >
              MARKALARIMIZ
            </a>
            <a
              href="/iletisim"
              className="hover:text-gray-400 transition-colors font-medium"
            >
              İLETİŞİM
            </a>
          </nav>

          {/* Mobil Menü (ikon) */}
          <div className="md:hidden">
            <button className="text-white">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-700">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo + açıklama */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-14 h-10 flex items-center justify-center">
                <Image
                  src="/images/trackdynamics_logo/Post3.png"
                  alt="TrackDynamics Logo"
                  width={56}
                  height={40}
                  className="max-w-full max-h-full object-contain filter brightness-110 contrast-110"
                />
              </div>
            </div>
            <p className="text-gray-400">
              Premium automotive parts and accessories supplier. Quality parts
              for all vehicle types.
            </p>
          </div>

          {/* Hızlı Linkler */}
          <div>
            <h3 className="text-white font-semibold mb-4">Hızlı Linkler</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Ana Sayfa
                </a>
              </li>
              <li>
                <a
                  href="/hakkimizda"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Hakkımızda
                </a>
              </li>
              <li>
                <a
                  href="/markalarimiz"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Markalarımız
                </a>
              </li>
              <li>
                <a
                  href="/iletisim"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  İletişim
                </a>
              </li>
            </ul>
          </div>

          {/* İletişim + Instagram */}
          <div>
            <h3 className="text-white font-semibold mb-4">İletişim</h3>
            <div className="text-gray-400 space-y-2">
              <p>Email: trackdynamicstr@gmail.com</p>
              <p>Tel: +90 538 441 5555</p>
              <p>
                Adres: Alacaatlı Mah. Alacaatlı Cad. No: 68-1/B Çankaya / Ankara
              </p>
              <p>
                <a
                  href="https://www.instagram.com/trackdynamics/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-red-500 transition-colors cursor-pointer"
                >
                  INSTAGRAM @trackdynamics
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 TrackDynamics. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}

/* Sağ altta sabit WhatsApp butonu */
function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/905474415555"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile iletişime geç"
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] shadow-lg shadow-black/40 flex items-center justify-center hover:scale-110 hover:shadow-xl transition-all duration-200">
        <svg
          viewBox="0 0 32 32"
          className="w-8 h-8 text-white"
          fill="currentColor"
        >
          <path d="M16.004 3.2c-7.032 0-12.8 5.648-12.8 12.632 0 2.226.6 4.392 1.744 6.296L3.2 28.8l6.8-1.76a12.76 12.76 0 0 0 6.008 1.528h.008c6.992 0 12.76-5.648 12.76-12.632 0-3.384-1.328-6.568-3.744-8.952A12.72 12.72 0 0 0 16.004 3.2Zm6.424 18.144c-.264.744-1.528 1.416-2.136 1.512-.568.088-1.288.16-2.088-.128-.48-.168-1.104-.36-1.912-.704-3.36-1.456-5.552-4.84-5.72-5.072-.168-.232-1.368-1.816-1.368-3.464 0-1.648.84-2.456 1.136-2.792.296-.336.648-.416.864-.416.216 0 .432.008.624.016.2.008.472-.076.744.568.264.64.896 2.216.976 2.376.08.16.136.344.024.552-.112.216-.168.344-.328.528-.168.192-.344.432-.488.584-.16.16-.328.336-.144.656.184.32.816 1.344 1.752 2.176 1.2 1.072 2.208 1.416 2.528 1.568.32.152.504.128.688-.08.184-.208.8-.928 1.016-1.248.216-.32.432-.264.72-.16.296.104 1.864.88 2.184 1.04.32.16.536.24.616.376.08.144.08.84-.184 1.584Z" />
        </svg>
      </div>
    </a>
  );
}
