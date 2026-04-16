'use client';
import Sidebar from '@/components/Sidebar';
import { useParams, useRouter } from 'next/navigation';

export default function RoleLayout({ children }: { children: React.ReactNode }) {
  const params = useParams();
  const router = useRouter();
  const role = params.role as string;

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar role={role} />
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b px-8 flex items-center justify-between">
          <h2 className="font-semibold text-gray-700 capitalize">Portal {role}</h2>
          <button 
            onClick={() => router.push('/login')}
            className="text-sm font-medium text-[#DC2626] border border-[#DC2626] px-4 py-1.5 rounded-lg hover:bg-[#DC2626] hover:text-white transition"
          >
            Logout
          </button>
        </header>
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
