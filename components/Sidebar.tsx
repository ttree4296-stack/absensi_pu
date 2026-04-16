import Link from 'next/link';
import { LayoutDashboard, Users, BookOpen, Settings } from 'lucide-react';

export default function Sidebar({ role }: { role: string }) {
  const menu = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20}/>, path: `/app/${role}/dashboard` },
    { name: 'Data Siswa', icon: <Users size={20}/>, path: `/app/${role}/siswa` },
    { name: 'Kurikulum', icon: <BookOpen size={20}/>, path: `/app/${role}/kurikulum` },
  ];

  return (
    <aside className="w-64 bg-white border-r h-screen flex flex-col">
      <div className="p-6 font-bold text-xl text-primary border-b">
        {role.toUpperCase()} PANEL
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {menu.map((item) => (
          <Link key={item.name} href={item.path} className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 text-gray-600 hover:text-primary transition">
            {item.icon} {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
