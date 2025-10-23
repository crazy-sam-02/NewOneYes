import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { 
  Users, 
  Wrench, 
  FileText, 
  DollarSign,
  Plus,
  TrendingUp,
  Calendar,
  Download
} from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AdminModule } from '../AdminLayout';
import { api } from '../../lib/api';

type Overview = { totalStudents: number; activeTrades: number; invoicesThisMonth: number; feesToday: number };

interface AdminDashboardProps {
  onNavigate: (module: AdminModule) => void;
}

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [overview, setOverview] = useState<Overview | null>(null);
  const [tradeRevenueData, setTradeRevenueData] = useState<Array<{ name: string; value: number }>>([]);
  const [studentDistributionData, setStudentDistributionData] = useState<Array<{ month: string; students: number }>>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const [ov, rev, trend] = await Promise.all([
          api.stats.admin(),
          api.stats.revenueByTrade(),
          api.stats.enrollmentTrend(),
        ]);
        if (!ignore) {
          setOverview(ov);
          setTradeRevenueData(rev);
          setStudentDistributionData(trend);
        }
      } catch (e: any) {
        if (!ignore) setError(e?.message || 'Failed to load dashboard data');
      }
    }
    load();
    return () => { ignore = true; };
  }, []);

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening at Cheyyar ITI today.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
          <Button className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Academic Calendar
          </Button>
        </div>
      </div>

      {error && <div className="text-sm text-red-600">{error}</div>}

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: 'Total Students', value: overview?.totalStudents ?? '—', icon: Users, color: 'text-blue-600' },
          { title: 'Active Trades', value: overview?.activeTrades ?? '—', icon: Wrench, color: 'text-green-600' },
          { title: 'Invoices This Month', value: overview?.invoicesThisMonth ?? '—', icon: FileText, color: 'text-orange-600' },
          { title: 'Fees Collected Today', value: overview ? `₹${(overview.feesToday).toLocaleString()}` : '—', icon: DollarSign, color: 'text-purple-600' },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">{stat.title}</CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl">{stat.value}</div>
                <p className="text-xs text-muted-foreground">Updated today</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Quick Actions
          </CardTitle>
          <CardDescription>Frequently used administrative tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => onNavigate('student')}>
              <Plus className="h-5 w-5" />
              Add Student
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => onNavigate('invoice')}>
              <FileText className="h-5 w-5" />
              Create Invoice
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => onNavigate('trade')}>
              <Wrench className="h-5 w-5" />
              Add Course
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => onNavigate('reports')}>
              <Download className="h-5 w-5" />
              Generate Report
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trade-wise Revenue */}
        <Card>
          <CardHeader>
            <CardTitle>Trade-wise Revenue Distribution</CardTitle>
            <CardDescription>Revenue breakdown by trade courses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={tradeRevenueData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {tradeRevenueData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Student Enrollment Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Student Enrollment Trend</CardTitle>
            <CardDescription>Monthly student enrollment numbers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={studentDistributionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="students" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest system activities and updates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { action: 'New student registered', details: 'Rajesh Kumar - Electrician Trade', time: '2 minutes ago' },
              { action: 'Invoice generated', details: 'INV-2024-0156 for ₹12,500', time: '15 minutes ago' },
              { action: 'Fee payment received', details: 'Payment of ₹8,000 from Priya Sharma', time: '1 hour ago' },
              { action: 'New trade added', details: 'Computer Operator & Programming Assistant', time: '3 hours ago' },
              { action: 'Report exported', details: 'Academic Year Report 2024-25', time: '5 hours ago' }
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0">
                <div>
                  <p className="font-medium">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.details}</p>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}