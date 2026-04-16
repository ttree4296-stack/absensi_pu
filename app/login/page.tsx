'use client';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const supabase = createClientComponentClient();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // 1. Proses Login ke Auth Supabase
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    
    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    if (data.user) {
      // 2. Ambil data Role dari tabel 'profiles' berdasarkan ID user yang login
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .single();

      if (profileError) {
        console.error("Error fetching profile:", profileError);
        alert("Gagal mengambil data profil.");
        setLoading(false);
        return;
      }

      // 3. Arahkan ke dashboard sesuai role (admin/guru/tendik)
      const role = profile?.role || 'guru'; 
      router.push(`/app/${role}/dashboard`);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border-t-4 border-[#DC2626]">
        <h2 className="text-2xl font-bold text-center mb-6 text-[#DC2626]">Login SMK Prima Unggul</h2>
        <div className="space-y-4">
          <input 
            type="email" placeholder="Email" 
            className="w-full p-3 border rounded-lg outline-none focus:border-[#DC2626]"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input 
            type="password" placeholder="Password" 
            className="w-full p-3 border rounded-lg outline-none focus:border-[#DC2626]"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#DC2626] text-white p-3 rounded-lg font-bold hover:bg-red-700 transition disabled:bg-gray-400"
          >
            {loading ? 'Mohon Tunggu...' : 'Masuk ke Aplikasi'}
          </button>
        </div>
      </form>
    </div>
  );
}
