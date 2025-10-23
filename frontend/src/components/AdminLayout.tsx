import React, { useState } from 'react';
import { AdminSidebar } from './admin/AdminSidebar';
import { AdminDashboard } from './admin/AdminDashboard';
import { AcademicModule } from './admin/AcademicModule';
import { TradeModule } from './admin/TradeModule';
import { FeesModule } from './admin/FeesModule';
import { StudentModule } from './admin/StudentModule';
import { InvoiceModule } from './admin/InvoiceModule';
import { ReportsModule } from './admin/ReportsModule';
import { UserModule } from './admin/UserModule';

interface User {
  id: string;
  username: string;
  role: 'admin' | 'guest' | 'student';
  name: string;
}

interface AdminLayoutProps {
  user: User;
  onLogout: () => void;
}

export type AdminModule = 'dashboard' | 'academic' | 'trade' | 'fees' | 'student' | 'invoice' | 'reports' | 'users';

export function AdminLayout({ user, onLogout }: AdminLayoutProps) {
  const [activeModule, setActiveModule] = useState<AdminModule>('dashboard');

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <AdminDashboard onNavigate={setActiveModule} />;
      case 'academic':
        return <AcademicModule />;
      case 'trade':
        return <TradeModule />;
      case 'fees':
        return <FeesModule />;
      case 'student':
        return <StudentModule />;
      case 'invoice':
        return <InvoiceModule />;
      case 'reports':
        return <ReportsModule />;
      case 'users':
        return <UserModule />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <AdminSidebar 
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