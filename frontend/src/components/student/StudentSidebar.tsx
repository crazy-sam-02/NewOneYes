import React from 'react';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  User,
  LogOut,
  GraduationCap
} from 'lucide-react';
import { StudentModule } from '../StudentLayout';

interface User {
  id: string;
  username: string;
  role: 'admin' | 'guest' | 'student';
  name: string;
}

interface StudentSidebarProps {
  user: User;
  activeModule: StudentModule;
  onModuleChange: (module: StudentModule) => void;
  onLogout: () => void;
}

export function StudentSidebar({ user, activeModule, onModuleChange, onLogout }: StudentSidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'courses', label: 'My Courses', icon: BookOpen },
    { id: 'invoices', label: 'My Invoices', icon: FileText },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="w-64 bg-white shadow-lg flex flex-col">
      {/* Header */}
      <div className="p-6 border-b">
        <div className="flex items-center mb-4">
          <GraduationCap className="h-8 w-8 text-blue-600 mr-2" />
          <div>
            <h2 className="text-lg text-blue-900">Cheyyar ITI</h2>
            <p className="text-sm text-gray-600">Student Portal</p>
          </div>
        </div>
      </div>

      {/* Student Info */}
      <div className="p-4 border-b">
        <div className="flex items-center mb-3">
          <Avatar className="h-12 w-12">
            <AvatarFallback className="bg-blue-100 text-blue-600 text-lg">
              {user.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="ml-3">
            <p className="font-medium text-gray-900">{user.name}</p>
            <p className="text-xs text-gray-500">Student ID: STU001</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary" className="text-xs">Electrician</Badge>
          <Badge variant="outline" className="text-xs">2024-25</Badge>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          
          return (
            <Button
              key={item.id}
              variant={isActive ? "secondary" : "ghost"}
              className={`w-full justify-start ${
                isActive 
                  ? "bg-blue-50 text-blue-700 hover:bg-blue-100" 
                  : "text-gray-700 hover:bg-gray-100"
              }`}
              onClick={() => onModuleChange(item.id as StudentModule)}
            >
              <Icon className="h-4 w-4 mr-3" />
              {item.label}
            </Button>
          );
        })}
      </nav>

      {/* Notifications */}
      <div className="p-4 mx-4 mb-4 bg-orange-50 rounded-lg border border-orange-200">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-orange-800">Notifications</span>
          <Badge variant="destructive" className="text-xs">2</Badge>
        </div>
        <p className="text-xs text-orange-700">
          You have pending fee payments. Check your invoices.
        </p>
      </div>

      {/* Footer */}
      <div className="p-4 border-t">
        <Button
          variant="ghost"
          className="w-full justify-start text-gray-700 hover:bg-red-50 hover:text-red-700"
          onClick={onLogout}
        >
          <LogOut className="h-4 w-4 mr-3" />
          Logout
        </Button>
      </div>
    </div>
  );
}