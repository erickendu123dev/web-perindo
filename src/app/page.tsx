import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between p-4 bg-white dark:bg-black text-black dark:text-white shadow-md">
        <div className="text-2xl font-bold text-red-600">Kreasi Kita</div>
        <nav>
          <ul className="flex space-x-4">
            <li><a href="#" className="hover:text-red-600">Home</a></li>
            <li><a href="#" className="hover:text-red-600">Disclaimer</a></li>
            <li><a href="#" className="hover:text-red-600">Cek Fakta</a></li>
            <li><a href="#" className="hover:text-red-600">Kepentingan</a></li>
            <li><a href="#" className="hover:text-red-600">Pemetaan Sikap</a></li>
          </ul>
        </nav>
      </header>
      <main>
        <section className="relative bg-gray-200 dark:bg-gray-800 h-[500px] flex items-center justify-start p-8">
          {/* Background image goes here */}
          <div className="absolute inset-0">
            <Image
              src="/hero-background.svg" // Placeholder for the actual image
              alt="UMKM Naik Kelas Background"
              layout="fill"
              objectFit="cover"
              className="opacity-70"
            />
          </div>
          <div className="relative z-10 text-white dark:text-gray-200 ml-16">
            <p className="text-lg mb-2">Bersama Berkarya | Bersama Sejahtera</p>
            <h1 className="text-5xl font-bold mb-4 text-red-600">UMKM NAIK KELAS</h1>
            <p className="text-xl mb-6">Platform kolaboratif pemberdayaan UMKM</p>
            <div className="flex space-x-4">
              <button className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-6 rounded-full">Lihat Program</button>
              <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-full">Cek Fakta</button>
            </div>
          </div>
        </section>
        <section className="py-16 bg-white dark:bg-black text-black dark:text-white text-center px-8">
          <h2 className="text-4xl font-bold mb-8 text-red-600">Tentang Kreasi Kita</h2>
          <p className="max-w-4xl mx-auto text-lg leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been
            the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of
            type and scrambled it to make a type specimen book. It has survived not only five centuries, but also
            the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s
          </p>
        </section>
        <section className="py-16 bg-white dark:bg-black text-black dark:text-white text-center px-8">
          <h2 className="text-4xl font-bold mb-8 text-red-600">Kategori UMKM</h2>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mb-2 shadow-lg">
                <Image src="/category-kuliner.svg" alt="Kuliner" width={128} height={128} objectFit="cover" />
              </div>
              <p className="text-lg">Kuliner</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mb-2 shadow-lg">
                <Image src="/category-wisata.svg" alt="Wisata" width={128} height={128} objectFit="cover" />
              </div>
              <p className="text-lg">Wisata</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mb-2 shadow-lg">
                <Image src="/category-kriya.svg" alt="Kriya" width={128} height={128} objectFit="cover" />
              </div>
              <p className="text-lg">Kriya</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mb-2 shadow-lg">
                <Image src="/category-musik.svg" alt="Musik" width={128} height={128} objectFit="cover" />
              </div>
              <p className="text-lg">Musik</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mb-2 shadow-lg">
                <Image src="/category-fashion.svg" alt="Fashion" width={128} height={128} objectFit="cover" />
              </div>
              <p className="text-lg">Fashion</p>
            </div>
          </div>
        </section>
        <section className="py-16 bg-white dark:bg-black text-black dark:text-white px-8 flex justify-center">
          <div className="flex flex-col lg:flex-row gap-4 max-w-6xl w-full">
            {/* Main Image */}
            <div className="relative w-full lg:w-2/3 h-96 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/main-image.svg" // Placeholder for the actual image
                alt="Main Event"
                layout="fill"
                objectFit="cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="bg-red-600 hover:bg-red-700 text-white p-4 rounded-full opacity-90">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-play"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                </button>
              </div>
            </div>
            {/* Smaller Images */}
            <div className="w-full lg:w-1/3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="relative h-48 rounded-lg overflow-hidden shadow-lg">
                <Image src="/small-image-1.svg" alt="Small Image 1" layout="fill" objectFit="cover" />
              </div>
              <div className="relative h-48 rounded-lg overflow-hidden shadow-lg">
                <Image src="/small-image-2.svg" alt="Small Image 2" layout="fill" objectFit="cover" />
              </div>
              <div className="relative h-48 rounded-lg overflow-hidden shadow-lg">
                <Image src="/small-image-3.svg" alt="Small Image 3" layout="fill" objectFit="cover" />
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-gray-100 dark:bg-gray-900 text-black dark:text-white text-center px-8">
          <h2 className="text-4xl font-bold mb-8 text-red-600">Info Terbaru Kreasi Kreatif</h2>
          <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
            {/* Card 1 */}
            <div className="bg-white dark:bg-black rounded-lg shadow-lg overflow-hidden w-full sm:w-64">
              <Image src="/info-1.svg" alt="Info 1" width={256} height={160} objectFit="cover" className="w-full h-40" />
              <div className="p-4 text-left">
                <p className="text-sm text-gray-500 dark:text-gray-400">Senin 22 Sept 2025</p>
                <p className="font-semibold text-lg">Kegiatan Kuliner Kreasi Kita</p>
              </div>
            </div>
            {/* Card 2 */}
            <div className="bg-white dark:bg-black rounded-lg shadow-lg overflow-hidden w-full sm:w-64">
              <Image src="/info-2.svg" alt="Info 2" width={256} height={160} objectFit="cover" className="w-full h-40" />
              <div className="p-4 text-left">
                <p className="text-sm text-gray-500 dark:text-gray-400">Jumat, 20 Sept 2025</p>
                <p className="font-semibold text-lg">Kegiatan UMKM Kreasi Kita</p>
              </div>
            </div>
            {/* Card 3 */}
            <div className="bg-white dark:bg-black rounded-lg shadow-lg overflow-hidden w-full sm:w-64">
              <Image src="/info-3.svg" alt="Info 3" width={256} height={160} objectFit="cover" className="w-full h-40" />
              <div className="p-4 text-left">
                <p className="text-sm text-gray-500 dark:text-gray-400">Kamis 21 Sept 2025</p>
                <p className="font-semibold text-lg">Kegiatan Fashion Kreasi Kita</p>
              </div>
            </div>
            {/* Card 4 */}
            <div className="bg-white dark:bg-black rounded-lg shadow-lg overflow-hidden w-full sm:w-64">
              <Image src="/info-4.svg" alt="Info 4" width={256} height={160} objectFit="cover" className="w-full h-40" />
              <div className="p-4 text-left">
                <p className="text-sm text-gray-500 dark:text-gray-400">Rabu 20 Sept 2025</p>
                <p className="font-semibold text-lg">Kegiatan Kreasi Kita</p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-white dark:bg-black text-black dark:text-white text-center px-8">
          <h2 className="text-4xl font-bold mb-4 text-red-600">ANGGOTA DPRD PROVINSI DAN KAB-KOTA SE INDONESIA</h2>
          <p className="max-w-4xl mx-auto text-lg leading-relaxed mb-8">
            List anggota DPRD PROVINSI dan KAB-KOTA Perindo SE INDONESIA berdasarkan wilayah
          </p>
          <div className="w-full max-w-6xl mx-auto relative h-[500px]">
            <Image src="/indonesia-map.svg" alt="Indonesia Map" fill objectFit="contain" />
        </div>
        </section>
      </main>
      <footer className="bg-blue-900 dark:bg-black text-white py-12 px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between gap-8">
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-4">Kantor Kreasi Kita</h3>
            <p>Jl.Raya........</p>
            <p>Telp :</p>
            <p>Fax :</p>
            <p>Email :</p>
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-4">Bantuan</h3>
            <ul>
              <li className="mb-2"><a href="#" className="hover:underline">Lihat Program</a></li>
              <li className="mb-2"><a href="#" className="hover:underline">Cek Fakta</a></li>
              <li className="mb-2"><a href="#" className="hover:underline">FAQ</a></li>
            </ul>
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-4">Media Sosial</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-gray-300"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-twitter"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17-18 11.6 2.2.1 4.4-.6 6-2 1.1-.9 1.8-2.2 2.1-3.7-.5 1.7-3.3 4.6-6.6 4.6-2.2 0-3.9-1.3-4.5-3 1.1.1 2.2 0 3.3-.8-1.4-.2-2.8-1.5-3.2-3.2-.2.4-.4.8-.4 1.2 1.3.1 2.4-.5 3.1-1.3-.8-.2-1.6-.7-2-1.8 0 0-.8 1.4-1 2.3 1.6.1 3.2-.2 4.2-.8-.7-1.1-1.3-2.4-1.3-4.8 0-.9.2-1.7.5-2.4 1.2 1.2 2.6 2 4.3 2.1-.2-1.3.1-2.7 1-3.6 1-.9 2.4-1.3 3.7-1.3 2.2 0 4 1 5.3 2.6 1-.3 2-.6 2.9-.9-.3 1.1-.9 2.1-1.8 2.7z"/></svg></a>
              <a href="#" className="text-white hover:text-gray-300"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg></a>
              <a href="#" className="text-white hover:text-gray-300"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
              <a href="#" className="text-white hover:text-gray-300"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube"><path d="M2.859 2.518A2.84 2.84 0 0 0 1 5.39v13.22c0 1.056.405 2.062 1.159 2.872 1.114 1.205 2.51 1.764 4.09 1.554 2.64-.34 5.253-.33 7.864-.32 2.62.01 5.244.02 7.876.35 1.583.21 2.978-.34 4.092-1.547.754-.813 1.159-1.82 1.159-2.874V5.39c0-1.055-.405-2.062-1.159-2.872-1.114-1.206-2.51-1.764-4.09-1.554-2.64.34-5.253.33-7.864.32-2.62-.01-5.244-.02-7.876-.35C5.467 1.764 4.072 2.322 2.859 2.518Z"/><path d="m10 15 5-3-5-3v6Z"/></svg></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
