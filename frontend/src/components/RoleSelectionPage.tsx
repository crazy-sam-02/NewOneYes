import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { GraduationCap, Shield, Users, ArrowLeft } from 'lucide-react';

interface RoleSelectionPageProps {
  onRoleSelect: (role: 'admin' | 'guest' | 'student') => void;
  onBack: () => void;
}

export function RoleSelectionPage({ onRoleSelect, onBack }: RoleSelectionPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          className="mb-6 text-gray-600 hover:text-gray-800"
          onClick={onBack}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <GraduationCap className="h-12 w-12 text-blue-600 mr-3" />
            <h1 className="text-gray-900">Cheyyar ITI Billing System</h1>
          </div>
          <h2 className="text-gray-700 mb-2">Select Your Role</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose your role to access your personalized dashboard and features.
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Admin Card */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer transform hover:-translate-y-1 transition-transform border-2 hover:border-red-200">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                <Shield className="h-8 w-8 text-red-600" />
              </div>
              <CardTitle className="text-red-700">Administrator</CardTitle>
              <CardDescription>
                Full system access for managing students, courses, fees, and reports
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li>• Manage academic years & trades</li>
                <li>• Student registration & records</li>
                <li>• Invoice generation & fees</li>
                <li>• Comprehensive reporting</li>
                <li>• User management & access control</li>
              </ul>
              <Button 
                className="w-full bg-red-600 hover:bg-red-700"
                onClick={() => onRoleSelect('admin')}
              >
                Continue as Admin
              </Button>
            </CardContent>
          </Card>

          {/* Student Card */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer transform hover:-translate-y-1 transition-transform border-2 hover:border-blue-200">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <GraduationCap className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-blue-700">Student</CardTitle>
              <CardDescription>
                Personal access to courses, invoices, and profile information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li>• View assigned courses & trades</li>
                <li>• Access personal invoices</li>
                <li>• Download fee receipts</li>
                <li>• Update profile information</li>
                <li>• View notifications & updates</li>
              </ul>
              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700"
                onClick={() => onRoleSelect('student')}
              >
                Continue as Student
              </Button>
            </CardContent>
          </Card>

          {/* Guest Card */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer transform hover:-translate-y-1 transition-transform border-2 hover:border-green-200">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-green-700">Guest User</CardTitle>
              <CardDescription>
                Limited access for viewing reports and dashboard overview
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li>• View dashboard overview</li>
                <li>• Access to reports section</li>
                <li>• Export report data</li>
                <li>• Read-only system access</li>
                <li>• No modification privileges</li>
              </ul>
              <Button 
                className="w-full bg-green-600 hover:bg-green-700"
                onClick={() => onRoleSelect('guest')}
              >
                Continue as Guest
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-sm text-gray-500">
          <p>© 2025 Cheyyar Industrial Training Institute. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
