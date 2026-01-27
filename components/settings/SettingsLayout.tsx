'use client';

import { ReactNode } from 'react';
import SettingsSidebar from './SettingsSidebar';
import Header from '../layout/Header';

interface SettingsLayoutProps {
  children: ReactNode;
  title?: string;
}

export default function SettingsLayout({ children, title }: SettingsLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <SettingsSidebar />
      <div className="ml-64">
        <Header title={title} />
        <main className="pt-20 px-12 pb-12 mt-8">
          {children}
        </main>
      </div>
    </div>
  );
}
