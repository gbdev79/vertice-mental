import type { Metadata } from 'next';
import { Suspense } from 'react';
import AdminNavbar from './AdminNavbar';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans">
      {/* usePathname() depende da URL, por isso a navbar precisa de Suspense */}
      <Suspense fallback={<div className="h-16 bg-[#121319]" />}>
        <AdminNavbar />
      </Suspense>
      <main className="flex-1 p-4 md:p-8 flex justify-center">
        <div className="w-full max-w-6xl">
          {children}
        </div>
      </main>
    </div>
  );
}
