import React, { useState } from 'react';
import { GuestSidebar } from './guest/GuestSidebar';
import { GuestDashboard } from './guest/GuestDashboard';
import { GuestReports } from './guest/GuestReports';

interface User {
  id: string;
  username: string;
  role: 'admin' | 'guest' | 'student';
  name: string;
}

interface GuestLayoutProps {
  user: User;
  onLogout: () => void;
}

export type GuestModule = 'dashboard' | 'reports';

export function GuestLayout({ user, onLogout }: GuestLayoutProps) {
  const [activeModule, setActiveModule] = useState<GuestModule>('dashboard');

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <GuestDashboard />;
      case 'reports':
        return <GuestReports />;
      default:
        return <GuestDashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <GuestSidebar 
        user={user}
        activeModule={activeModule}
        onModuleChange={setActiveModule}
        onLogout={onLogout}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto">
          {renderModule()}
        </main>
      </div>
    </div>
  );
}