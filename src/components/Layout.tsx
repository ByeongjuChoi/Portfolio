import Header from './Header';
import Sidebar from './Sidebar';
import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dark bg-background text-gray-100 min-h-screen">
      <Header />
      <Sidebar />
      <main className="ml-64 mt-20 px-10 py-8">{children}</main>
    </div>
  );
}

