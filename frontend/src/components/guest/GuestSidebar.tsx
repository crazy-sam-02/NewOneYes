import React from 'react';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { 
  LayoutDashboard, 
  BarChart3, 
  LogOut,
  GraduationCap,
  Eye
} from 'lucide-react';
import { GuestModule } from '../GuestLayout';

interface User {
  id: string;
  username: string;
  role: 'admin' | 'guest' | 'student';
  name: string;
}

interface GuestSidebarProps {
  user: User;
  activeModule: GuestModule;
  onModuleChange: (module: GuestModule) => void;
  onLogout: () => void;
}

export function GuestSidebar({ user, activeModule, onModuleChange, onLogout }: GuestSidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
  ];

  return (
    <div className="w-64 bg-white shadow-lg flex flex-col">
      {/* Header */}
      <div className="p-6 border-b">
        <div className="flex items-center mb-4">
          <GraduationCap className="h-8 w-8 text-blue-600 mr-2" />
          <div>
            <h2 className="text-lg text-blue-900">Cheyyar ITI</h2>
            <p className="text-sm text-gray-600">Guest Access</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-b">
        <div className="flex items-center">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-green-100 text-green-600">
              {user.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="ml-3">
            <p className="text-sm text-gray-900">{user.name}</p>
            <div className="flex items-center gap-1">
              <Eye className="h-3 w-3 text-gray-400" />
              <p className="text-xs text-gray-500">Read-only Access</p>
            </div>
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
                  ? "bg-green-50 text-green-700 hover:bg-green-100" 
                  : "text-gray-700 hover:bg-gray-100"
              }`}
              onClick={() => onModuleChange(item.id as GuestModule)}
            >
              <Icon className="h-4 w-4 mr-3" />
              {item.label}
            </Button>
          );
        })}
      </nav>

      {/* Access Notice */}
      <div className="p-4 mx-4 mb-4 bg-yellow-50 rounded-lg border border-yellow-200">
        <div className="flex items-center gap-2 mb-1">
          <Eye className="h-4 w-4 text-yellow-600" />
          <span className="text-sm text-yellow-800">Guest Mode</span>
        </div>
        <p className="text-xs text-yellow-700">
          You have read-only access to dashboard and reports.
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