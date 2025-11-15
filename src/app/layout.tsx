import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/components/auth/AuthProvider';
import { Sidebar } from '@/components/layout/Sidebar';
import { FloatingHearts } from '@/components/romantic/FloatingHearts';

export const metadata: Metadata = {
  title: '小张的学习花园',
  description: '为你精心打造的学习笔记空间',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        <AuthProvider>
          <FloatingHearts />
          <div className="flex h-screen overflow-hidden bg-white relative z-10">
            <Sidebar />
            <main className="flex-1 overflow-y-auto">
              {children}
            </main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
