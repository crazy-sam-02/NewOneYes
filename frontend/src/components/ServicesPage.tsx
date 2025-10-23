import React from 'react';
import { Button } from './ui/button';
import { GraduationCap, ArrowLeft, Shield, BookOpen, Users, Receipt, BarChart3, GraduationCap as Cap, Wallet, FileText, TrendingUp, Calendar, Award } from 'lucide-react';

interface ServicesPageProps {
  onBack: () => void;
  onLoginClick: () => void;
}

export function ServicesPage({ onBack, onLoginClick }: ServicesPageProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                onClick={onBack}
                variant="ghost"
                size="sm"
                className="text-gray-600 hover:text-blue-600"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-blue-900">Cheyyar ITI</h1>
                <p className="text-xs text-gray-500">Billing System</p>
              </div>
            </div>

            <Button 
              onClick={onLoginClick}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Login
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-gray-900 mb-4">Our Services</h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Comprehensive billing and management solutions tailored for educational institutions. 
            Our platform provides powerful tools for administrators, students, and stakeholders.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Admin Services */}
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6">
                <Shield className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-gray-900 mb-3">Admin Control Panel</h3>
              <p className="text-gray-600 mb-4">
                Complete administrative control with advanced features for managing the entire institute ecosystem.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Student record management
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Fee structure configuration
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Academic year setup
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  User role management
                </li>
              </ul>
            </div>

            {/* Student Portal */}
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-gray-900 mb-3">Student Portal</h3>
              <p className="text-gray-600 mb-4">
                Dedicated student interface for accessing courses, fees, and personal information.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Course enrollment tracking
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Invoice viewing & download
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Profile management
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Payment history
                </li>
              </ul>
            </div>

            {/* Guest Access */}
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-gray-900 mb-3">Guest Access</h3>
              <p className="text-gray-600 mb-4">
                Limited read-only access for stakeholders to view institutional data and reports.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Dashboard overview
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Report generation
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Statistical insights
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Data export capabilities
                </li>
              </ul>
            </div>

            {/* Invoice Management */}
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <Receipt className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-gray-900 mb-3">Invoice Management</h3>
              <p className="text-gray-600 mb-4">
                Automated billing system with comprehensive invoice generation and tracking.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Auto-generated invoices
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Payment tracking
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Due date reminders
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  PDF receipt generation
                </li>
              </ul>
            </div>

            {/* Analytics & Reports */}
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center mb-6">
                <BarChart3 className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-gray-900 mb-3">Analytics & Reports</h3>
              <p className="text-gray-600 mb-4">
                Comprehensive reporting with data visualization and business intelligence.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Interactive dashboards
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Custom report generation
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Data visualization charts
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Export to Excel/PDF
                </li>
              </ul>
            </div>

            {/* Academic Management */}
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-6">
                <Cap className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-gray-900 mb-3">Academic Management</h3>
              <p className="text-gray-600 mb-4">
                Streamlined management of academic programs, trades, and course structures.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Trade/course creation
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Academic year management
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Enrollment tracking
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Batch management
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-4">Key Features</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Advanced capabilities designed to streamline educational institution management
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wallet className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="text-gray-900 mb-2">Fee Management</h4>
              <p className="text-sm text-gray-600">Configure and manage fee structures for different trades and academic years</p>
            </div>

            <div className="bg-white p-6 rounded-lg text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="text-gray-900 mb-2">Document Generation</h4>
              <p className="text-sm text-gray-600">Automated generation of invoices, receipts, and official documents</p>
            </div>

            <div className="bg-white p-6 rounded-lg text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <h4 className="text-gray-900 mb-2">Real-time Analytics</h4>
              <p className="text-sm text-gray-600">Live data insights with interactive charts and performance metrics</p>
            </div>

            <div className="bg-white p-6 rounded-lg text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-6 w-6 text-orange-600" />
              </div>
              <h4 className="text-gray-900 mb-2">Role-based Access</h4>
              <p className="text-sm text-gray-600">Secure access control with customized dashboards for each user role</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-white mb-4">Ready to Get Started?</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Access your personalized dashboard and explore all the features our system has to offer.
          </p>
          <Button 
            onClick={onLoginClick}
            size="lg"
            className="bg-white text-blue-600 hover:bg-gray-100"
          >
            Login to Your Account
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm">© 2025 Cheyyar Industrial Training Institute. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
