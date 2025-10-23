import React from 'react';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Separator } from '../ui/separator';
import { 
  LayoutDashboard, 
  Calendar, 
  Wrench, 
  DollarSign, 
  Users, 
  FileText, 
  BarChart3, 
  Settings,
  LogOut,
  GraduationCap
} from 'lucide-react';
import { AdminModule } from '../AdminLayout';

interface User {
  id: string;
  username: string;
  role: 'admin' | 'guest' | 'student';
  name: string;
}

interface AdminSidebarProps {
  user: User;
  activeModule: AdminModule;
  onModuleChange: (module: AdminModule) => void;
  onLogout: () => void;
}

export function AdminSidebar({ user, activeModule, onModuleChange, onLogout }: AdminSidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'academic', label: 'Academic Years', icon: Calendar },
    { id: 'trade', label: 'Trades', icon: Wrench },
    { id: 'fees', label: 'Fees Structure', icon: DollarSign },
    { id: 'student', label: 'Students', icon: Users },
    { id: 'invoice', label: 'Invoices', icon: FileText },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'users', label: 'User Management', icon: Settings },
  ];

  return (
    <div className="w-64 bg-white shadow-lg flex flex-col">
      {/* Header */}
      <div className="p-6 border-b bg-[rgba(41,0,239,0)]">
        <div className="flex items-center mb-4">
          <GraduationCap className="h-8 w-8 text-blue-600 mr-2" />
          <div>
            <h2 className="text-lg text-blue-900">Cheyyar ITI</h2>
            <p className="text-sm text-gray-600">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-b">
        <div className="flex items-center">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-red-100 text-red-600">
              {user.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="ml-3">
            <p className="text-sm text-gray-900">{user.name}</p>
            <p className="text-xs text-gray-500 capitalize">{user.role}</p>
          </div>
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
                  ? "bg-red-50 text-red-700 hover:bg-red-100" 
                  : "text-gray-700 hover:bg-gray-100"
              }`}
              onClick={() => onModuleChange(item.id as AdminModule)}
            >
              <Icon className="h-4 w-4 mr-3" />
              {item.label}
            </Button>
          );
        })}
      </nav>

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