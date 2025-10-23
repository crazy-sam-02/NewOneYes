import React from 'react';
import { Button } from './ui/button';
import { GraduationCap, ArrowLeft, Mail, Phone, MapPin, Clock, Send, MessageSquare, Building2 } from 'lucide-react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner@2.0.3';

interface ContactPageProps {
  onBack: () => void;
  onLoginClick: () => void;
}

export function ContactPage({ onBack, onLoginClick }: ContactPageProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message sent successfully! We will get back to you soon.');
  };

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
          <h2 className="text-gray-900 mb-4">Contact Us</h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            We're here to help! Reach out to us for any inquiries, support, or feedback 
            regarding our billing system or institute services.
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h3 className="text-gray-900 mb-6">Get in Touch</h3>
                <p className="text-gray-600 mb-8">
                  Have questions about our billing system or want to learn more about Cheyyar ITI? 
                  We're always happy to hear from you.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                {/* Address */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-gray-900 mb-2">Visit Us</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Cheyyar Industrial Training Institute<br />
                        Cheyyar, Tamil Nadu<br />
                        India - 604407
                      </p>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-gray-900 mb-2">Email Us</h4>
                      <p className="text-gray-600 text-sm">
                        info@cheyyariti.edu.in<br />
                        billing@cheyyariti.edu.in
                      </p>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-gray-900 mb-2">Call Us</h4>
                      <p className="text-gray-600 text-sm">
                        +91 123 456 7890<br />
                        +91 098 765 4321
                      </p>
                    </div>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-6 rounded-xl">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-gray-900 mb-2">Office Hours</h4>
                      <p className="text-gray-600 text-sm">
                        Monday - Friday: 9:00 AM - 5:00 PM<br />
                        Saturday: 9:00 AM - 1:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white border border-gray-200 rounded-2xl p-8 lg:p-10">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <MessageSquare className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-gray-900">Send us a Message</h3>
                    <p className="text-sm text-gray-600">We'll respond within 24 hours</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        First Name <span className="text-red-500">*</span>
                      </label>
                      <Input 
                        type="text" 
                        placeholder="Enter your first name"
                        required
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        Last Name <span className="text-red-500">*</span>
                      </label>
                      <Input 
                        type="text" 
                        placeholder="Enter your last name"
                        required
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <Input 
                        type="email" 
                        placeholder="your.email@example.com"
                        required
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <Input 
                        type="tel" 
                        placeholder="+91 123 456 7890"
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <Input 
                      type="text" 
                      placeholder="What is this regarding?"
                      required
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <Textarea 
                      placeholder="Please provide details about your inquiry..."
                      rows={6}
                      required
                      className="w-full resize-none"
                    />
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    size="lg"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Department Contacts */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-gray-900 mb-4">Department Contacts</h3>
            <p className="text-gray-600">Reach out to specific departments for specialized assistance</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Admissions */}
            <div className="bg-white p-8 rounded-xl border border-gray-200 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="text-gray-900 mb-3">Admissions Office</h4>
              <p className="text-gray-600 text-sm mb-4">
                For new student admissions, enrollment, and course information
              </p>
              <div className="text-sm text-gray-700">
                <p className="mb-1">admissions@cheyyariti.edu.in</p>
                <p>+91 123 456 7891</p>
              </div>
            </div>

            {/* Billing */}
            <div className="bg-white p-8 rounded-xl border border-gray-200 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="text-gray-900 mb-3">Billing & Accounts</h4>
              <p className="text-gray-600 text-sm mb-4">
                For fee-related queries, invoices, and payment information
              </p>
              <div className="text-sm text-gray-700">
                <p className="mb-1">billing@cheyyariti.edu.in</p>
                <p>+91 123 456 7892</p>
              </div>
            </div>

            {/* Technical Support */}
            <div className="bg-white p-8 rounded-xl border border-gray-200 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="text-gray-900 mb-3">Technical Support</h4>
              <p className="text-gray-600 text-sm mb-4">
                For system access issues, login problems, and technical assistance
              </p>
              <div className="text-sm text-gray-700">
                <p className="mb-1">support@cheyyariti.edu.in</p>
                <p>+91 123 456 7893</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-white mb-4">Already Registered?</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Access your account to manage billing, view invoices, and more.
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
