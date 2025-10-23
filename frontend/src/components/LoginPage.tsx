import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { ArrowLeft, Shield, Users, GraduationCap, Eye, EyeOff, Lock, User } from 'lucide-react';

interface LoginPageProps {
  onLogin: (username: string, password: string, role: 'admin' | 'guest' | 'student') => void;
  onBack: () => void;
}

export function LoginPage({ onLogin, onBack }: LoginPageProps) {
  const [selectedRole, setSelectedRole] = useState<'admin' | 'guest' | 'student' | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole) {
      onLogin(username, password, selectedRole);
    }
  };

  const roles = [
    {
      id: 'admin' as const,
      name: 'Administrator',
      icon: Shield,
      color: 'from-red-500 to-pink-600',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/30',
      hoverBorder: 'hover:border-red-500',
      textColor: 'text-red-500',
      description: 'Full system access',
    },
    {
      id: 'student' as const,
      name: 'Student',
      icon: GraduationCap,
      color: 'from-blue-500 to-cyan-600',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/30',
      hoverBorder: 'hover:border-blue-500',
      textColor: 'text-blue-500',
      description: 'Personal dashboard',
    },
    {
      id: 'guest' as const,
      name: 'Guest',
      icon: Users,
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/30',
      hoverBorder: 'hover:border-green-500',
      textColor: 'text-green-500',
      description: 'Read-only access',
    },
  ];

  return (
    <div className="min-h-screen w-screen overflow-hidden relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute top-0 -right-4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40" />
      </div>

      {/* Back Button */}
      <Button 
        onClick={onBack}
        variant="ghost"
        className="absolute top-6 left-6 text-white/80 hover:text-white hover:bg-white/10 backdrop-blur-sm z-20"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Home
      </Button>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Branding */}
          <div className="hidden lg:block">
            <div className="backdrop-blur-md bg-white/5 rounded-3xl p-12 border border-white/10">
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/50">
                  <GraduationCap className="h-9 w-9 text-white" />
                </div>
                <div>
                  <h1 className="text-white text-3xl">Cheyyar ITI</h1>
                  <p className="text-purple-200">Billing Management System</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-white text-xl mb-2">Welcome Back!</h3>
                  <p className="text-white/60">
                    Access your personalized dashboard with role-based features designed for your needs.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center mt-1">
                      <Shield className="h-4 w-4 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="text-white">Secure Authentication</h4>
                      <p className="text-sm text-white/60">Your data is protected with industry-standard security</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center mt-1">
                      <GraduationCap className="h-4 w-4 text-purple-400" />
                    </div>
                    <div>
                      <h4 className="text-white">Role-Based Access</h4>
                      <p className="text-sm text-white/60">Customized dashboard based on your user role</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center mt-1">
                      <Users className="h-4 w-4 text-pink-400" />
                    </div>
                    <div>
                      <h4 className="text-white">24/7 Access</h4>
                      <p className="text-sm text-white/60">Manage your billing anytime, anywhere</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="backdrop-blur-md bg-white/10 rounded-3xl p-8 lg:p-12 border border-white/20 shadow-2xl">
            <div className="mb-8">
              <h2 className="text-white text-3xl mb-2">Sign In</h2>
              <p className="text-white/60">Select your role and enter your credentials</p>
            </div>

            {/* Role Selection */}
            <div className="mb-8">
              <Label className="text-white mb-4 block">Select Role</Label>
              <div className="grid grid-cols-3 gap-3">
                {roles.map((role) => {
                  const Icon = role.icon;
                  const isSelected = selectedRole === role.id;
                  
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role.id)}
                      className={`
                        relative p-4 rounded-xl border-2 transition-all duration-300
                        ${isSelected 
                          ? `${role.bgColor} ${role.borderColor} scale-105` 
                          : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                        }
                      `}
                    >
                      <div className="flex flex-col items-center space-y-2">
                        <div className={`
                          w-12 h-12 rounded-xl flex items-center justify-center
                          ${isSelected ? `bg-gradient-to-br ${role.color}` : 'bg-white/10'}
                          transition-all duration-300
                        `}>
                          <Icon className={`h-6 w-6 ${isSelected ? 'text-white' : 'text-white/60'}`} />
                        </div>
                        <span className={`text-sm ${isSelected ? 'text-white' : 'text-white/60'}`}>
                          {role.name}
                        </span>
                      </div>
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-white animate-pulse" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Login Form */}
            {selectedRole && (
              <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in-up">
                {/* Username */}
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-white">Username</Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-white/40" />
                    </div>
                    <Input
                      id="username"
                      type="text"
                      placeholder="Enter your username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:bg-white/15 focus:border-white/40"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-white">Password</Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-white/40" />
                    </div>
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="pl-10 pr-10 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:bg-white/15 focus:border-white/40"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-white/60" />
                      ) : (
                        <Eye className="h-4 w-4 text-white/60" />
                      )}
                    </Button>
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between text-sm">
                  <button type="button" className="text-white/60 hover:text-white transition-colors">
                    Forgot password?
                  </button>
                </div>

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white border-0 shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-all duration-300 h-12"
                >
                  Sign In as {roles.find(r => r.id === selectedRole)?.name}
                </Button>

                {/* Demo Credentials */}
                <div className="mt-6 backdrop-blur-sm bg-white/5 rounded-xl p-4 border border-white/10">
                  <p className="text-sm text-white/80 mb-2">Demo Credentials:</p>
                  <div className="text-xs text-white/60 space-y-1">
                    <p>Username: <span className="font-mono bg-white/10 px-2 py-1 rounded">{selectedRole}</span></p>
                    <p>Password: <span className="font-mono bg-white/10 px-2 py-1 rounded">password</span></p>
                  </div>
                </div>
              </form>
            )}

            {!selectedRole && (
              <div className="text-center py-8 text-white/60">
                Please select a role to continue
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-white/40 text-sm">
          © 2025 Cheyyar Industrial Training Institute. All rights reserved.
        </div>
      </div>

      {/* Custom Styles */}
      <style>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out;
        }
        
        .animation-delay-2000 {
          animation-delay: 2000ms;
        }
        
        .animation-delay-4000 {
          animation-delay: 4000ms;
        }
      `}</style>
    </div>
  );
}
