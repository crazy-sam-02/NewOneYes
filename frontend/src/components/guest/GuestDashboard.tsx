import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  Users, 
  Wrench, 
  FileText, 
  DollarSign,
  Eye,
  Download,
  Calendar
} from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { api } from '../../lib/api';

type Overview = { totalStudents: number; activeTrades: number; invoicesThisMonth: number; feesToday: number };

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export function GuestDashboard() {
  const [overview, setOverview] = useState<Overview | null>(null);
  const [tradeRevenueData, setTradeRevenueData] = useState<Array<{ name: string; value: number }>>([]);
  const [studentDistributionData, setStudentDistributionData] = useState<Array<{ month: string; students: number }>>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const [ov, rev, trend] = await Promise.all([
          api.stats.guest(),
          api.stats.revenueByTrade(),
          api.stats.enrollmentTrend(),
        ]);
        if (!ignore) {
          setOverview(ov);
          setTradeRevenueData(rev);
          setStudentDistributionData(trend);
        }
      } catch (e: any) {
        if (!ignore) setError(e?.message || 'Failed to load overview');
      }
    }
    load();
    return () => { ignore = true; };
  }, []);
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl text-gray-900">Dashboard Overview</h1>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <Eye className="h-3 w-3 mr-1" />
              Read-only
            </Badge>
          </div>
          <p className="text-gray-600">View-only access to Cheyyar ITI system overview and statistics.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export Data
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            View Calendar
          </Button>
        </div>
      </div>

      {/* Access Notice */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Eye className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium text-blue-900">Guest Access Mode</h3>
              <p className="text-sm text-blue-700">
                You have read-only access to dashboard and reports. Contact admin for full access privileges.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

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
            <Card key={index} className="hover:shadow-md transition-shadow opacity-90">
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

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trade-wise Revenue */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Trade-wise Revenue Distribution
              <Badge variant="secondary" className="text-xs">View Only</Badge>
            </CardTitle>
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
            <CardTitle className="flex items-center gap-2">
              Student Enrollment Trend
              <Badge variant="secondary" className="text-xs">View Only</Badge>
            </CardTitle>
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

      {/* System Overview */}
      <Card>
        <CardHeader>
          <CardTitle>System Overview</CardTitle>
          <CardDescription>Current system statistics and information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl text-blue-600 mb-1">8</div>
              <p className="text-sm text-gray-600">Academic Years</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl text-green-600 mb-1">15</div>
              <p className="text-sm text-gray-600">Available Trades</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl text-orange-600 mb-1">5</div>
              <p className="text-sm text-gray-600">Active Users</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity (Read-Only) */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Recent System Activity
            <Badge variant="outline" className="text-xs">Read Only</Badge>
          </CardTitle>
          <CardDescription>Latest system activities (view-only access)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { action: 'Student registered', details: 'Rajesh Kumar - Electrician Trade', time: '2 minutes ago' },
              { action: 'Invoice generated', details: 'INV-2024-0156 for ₹12,500', time: '15 minutes ago' },
              { action: 'Fee payment received', details: 'Payment of ₹8,000', time: '1 hour ago' },
              { action: 'Report exported', details: 'Academic Year Report 2024-25', time: '5 hours ago' }
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0 opacity-80">
                <div>
                  <p className="font-medium text-gray-700">{activity.action}</p>
                  <p className="text-sm text-gray-500">{activity.details}</p>
                </div>
                <span className="text-xs text-gray-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}