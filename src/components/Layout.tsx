import Header from './Header';
import Sidebar from './Sidebar';
import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-emerald-900 text-emerald-100 font-mono">
        <Header />
        <Sidebar />
        <main className="ml-64 mt-20 px-10 py-8 space-y-12 bg-emerald-900/20 backdrop-blur-md rounded-xl shadow-xl">
            {children}
        </main>
    </div>
  );
}

