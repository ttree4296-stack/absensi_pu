import Link from 'next/link';
import { Monitor, Camera, Landmark, Radio, Briefcase, ShoppingBag } from 'lucide-react';

const majors = [
  { id: 'TKJ', name: 'Teknik Komputer Jaringan', icon: <Monitor /> },
  { id: 'DKV', name: 'Desain Komunikasi Visual', icon: <Camera /> },
  { id: 'AK', name: 'Akuntansi', icon: <Landmark /> },
  { id: 'BC', name: 'Broadcasting', icon: <Radio /> },
  { id: 'MPLB', name: 'Manajemen Perkantoran', icon: <Briefcase /> },
  { id: 'BD', name: 'Bisnis Digital', icon: <ShoppingBag /> },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <nav className="p-6 flex justify-between items-center bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-primary">SMK Prima Unggul</h1>
        <Link href="/login" className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-red-700 transition">
          Login
        </Link>
      </nav>

      <section className="py-20 text-center px-4">
        <h2 className="text-4xl font-extrabold mb-4">Membangun Masa Depan Gemilang</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">Sekolah vokasi unggulan yang mencetak tenaga kerja profesional dan berjiwa wirausaha.</p>
      </section>

      {/* Majors Grid */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <h3 className="text-2xl font-bold mb-8 text-center">Kompetensi Keahlian</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {majors.map((m) => (
            <div key={m.id} className="p-8 bg-white rounded-xl shadow-sm border-t-4 border-primary hover:shadow-md transition">
              <div className="text-primary mb-4">{m.icon}</div>
              <h4 className="font-bold text-xl mb-2">{m.id}</h4>
              <p className="text-gray-500">{m.name}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
