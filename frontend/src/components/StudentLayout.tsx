import React, { useState } from 'react';
import { StudentSidebar } from './student/StudentSidebar';
import { StudentDashboard } from './student/StudentDashboard';
import { StudentCourses } from './student/StudentCourses';
import { StudentInvoices } from './student/StudentInvoices';
import { StudentProfile } from './student/StudentProfile';

interface User {
  id: string;
  username: string;
  role: 'admin' | 'guest' | 'student';
  name: string;
}

interface StudentLayoutProps {
  user: User;
  onLogout: () => void;
}

export type StudentModule = 'dashboard' | 'courses' | 'invoices' | 'profile';

export function StudentLayout({ user, onLogout }: StudentLayoutProps) {
  const [activeModule, setActiveModule] = useState<StudentModule>('dashboard');

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <StudentDashboard user={user} />;
      case 'courses':
        return <StudentCourses user={user} />;
      case 'invoices':
        return <StudentInvoices user={user} />;
      case 'profile':
        return <StudentProfile user={user} />;
      default:
        return <StudentDashboard user={user} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <StudentSidebar 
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