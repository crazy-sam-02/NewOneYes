import React from 'react';
import { Button } from './ui/button';
import { GraduationCap, ArrowLeft, Target, Eye, Award, Users, BookOpen, Briefcase, CheckCircle, TrendingUp } from 'lucide-react';

interface AboutPageProps {
  onBack: () => void;
  onLoginClick: () => void;
}

export function AboutPage({ onBack, onLoginClick }: AboutPageProps) {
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
          <h2 className="text-gray-900 mb-4">About Cheyyar ITI</h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Excellence in technical education and skill development for over a decade. 
            Empowering students with industry-relevant training and certification.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            {/* Mission */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-10 rounded-2xl">
              <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To provide world-class technical education and vocational training to students, 
                equipping them with the skills and knowledge necessary to excel in their chosen 
                trades. We are committed to fostering an environment of innovation, practical 
                learning, and professional development that prepares our students for successful 
                careers in industry.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-10 rounded-2xl">
              <div className="w-16 h-16 bg-purple-600 rounded-xl flex items-center justify-center mb-6">
                <Eye className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To be recognized as a leading Industrial Training Institute in Tamil Nadu, 
                setting benchmarks in technical education and skill development. We envision 
                creating a future where every student from our institute becomes a skilled 
                professional, contributing meaningfully to industry growth and national development.
              </p>
            </div>
          </div>

          {/* Institute Overview */}
          <div className="bg-white rounded-2xl border border-gray-200 p-10">
            <h3 className="text-gray-900 mb-6 text-center">Institute Overview</h3>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <div className="text-blue-600 mb-2">500+</div>
                <p className="text-gray-600">Active Students</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-green-600" />
                </div>
                <div className="text-blue-600 mb-2">15+</div>
                <p className="text-gray-600">Trade Programs</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="h-8 w-8 text-purple-600" />
                </div>
                <div className="text-blue-600 mb-2">50+</div>
                <p className="text-gray-600">Experienced Faculty</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-orange-600" />
                </div>
                <div className="text-blue-600 mb-2">10+</div>
                <p className="text-gray-600">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Billing System */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-gray-900 mb-4">About Our Billing System</h2>
              <p className="text-gray-600 text-lg">
                A comprehensive digital solution designed to streamline administrative operations
              </p>
            </div>

            <div className="bg-white rounded-2xl p-10 shadow-sm">
              <p className="text-gray-700 mb-6 leading-relaxed">
                The Cheyyar ITI Billing System is a state-of-the-art web application developed to 
                modernize and simplify the management of student billing, fee collection, and 
                financial reporting. Built with cutting-edge technology and user-centric design, 
                our system serves three distinct user roles with tailored functionality.
              </p>

              <div className="space-y-6 mt-8">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 mb-2">Role-Based Access Control</h4>
                    <p className="text-gray-600">
                      Secure authentication system with dedicated dashboards for Administrators, 
                      Students, and Guest users, ensuring data privacy and appropriate access levels.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 mb-2">Automated Billing & Invoicing</h4>
                    <p className="text-gray-600">
                      Intelligent invoice generation with customizable fee structures, automatic 
                      calculations, and instant PDF receipt generation for seamless financial operations.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 mb-2">Comprehensive Reporting</h4>
                    <p className="text-gray-600">
                      Real-time analytics dashboards with interactive charts, data visualization, 
                      and export capabilities for informed decision-making and transparency.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 mb-2">Student Management</h4>
                    <p className="text-gray-600">
                      Complete student lifecycle management from admission to graduation, including 
                      enrollment tracking, course assignment, and detailed record maintenance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-gray-600">Principles that guide our institution and system development</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Award className="h-10 w-10 text-white" />
              </div>
              <h4 className="text-gray-900 mb-3">Excellence</h4>
              <p className="text-gray-600">
                Committed to delivering the highest quality education and administrative services
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <TrendingUp className="h-10 w-10 text-white" />
              </div>
              <h4 className="text-gray-900 mb-3">Innovation</h4>
              <p className="text-gray-600">
                Embracing technology and modern solutions to enhance learning and operations
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Users className="h-10 w-10 text-white" />
              </div>
              <h4 className="text-gray-900 mb-3">Integrity</h4>
              <p className="text-gray-600">
                Maintaining transparency, honesty, and ethical practices in all our endeavors
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-white mb-4">Join Our Community</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Experience world-class technical education with modern administrative excellence.
          </p>
          <Button 
            onClick={onLoginClick}
            size="lg"
            className="bg-white text-blue-600 hover:bg-gray-100"
          >
            Access Your Account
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
