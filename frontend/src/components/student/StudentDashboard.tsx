import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  BookOpen, 
  FileText, 
  DollarSign,
  Calendar,
  Download,
  Bell,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';

interface User { id: string; username: string; role: 'admin' | 'guest' | 'student'; name: string; studentId?: string }

interface StudentDashboardProps {
  user: User;
}

const initialStudentData = {
  studentId: 'STU001',
  trade: 'Electrician',
  academicYear: '2024-25',
  batch: 'Morning',
  joiningDate: '2024-01-15',
  courseDuration: '12 months',
  completionPercentage: 65,
  totalFees: 25000,
  paidFees: 15000,
  pendingFees: 10000
};

const enrolledCourses = [
  { name: 'Basic Electrical Theory', progress: 85, status: 'In Progress' },
  { name: 'Wiring Techniques', progress: 70, status: 'In Progress' },
  { name: 'Motor Controls', progress: 100, status: 'Completed' },
  { name: 'Safety Protocols', progress: 45, status: 'In Progress' }
];

const recentInvoices = [
  { id: 'INV-2024-0156', date: '2024-06-15', amount: 5000, status: 'Paid' },
  { id: 'INV-2024-0198', date: '2024-07-15', amount: 5000, status: 'Pending' },
  { id: 'INV-2024-0234', date: '2024-08-15', amount: 5000, status: 'Pending' }
];

const notifications = [
  { 
    title: 'Fee Payment Due', 
    message: 'Your next installment of ₹5,000 is due on July 20th', 
    type: 'warning',
    time: '2 days ago'
  },
  { 
    title: 'Course Materials Available', 
    message: 'New study materials for Motor Controls have been uploaded', 
    type: 'info',
    time: '1 week ago'
  },
  { 
    title: 'Exam Schedule Released', 
    message: 'Mid-term examinations will be conducted from July 25-30', 
    type: 'info',
    time: '2 weeks ago'
  }
];

export function StudentDashboard({ user }: StudentDashboardProps) {
  const [studentData, setStudentData] = useState(initialStudentData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    async function load() {
      if (!user.studentId) { setLoading(false); return; }
      try {
        const stats = await api.stats.student(user.studentId);
        if (!ignore) {
          setStudentData((prev: typeof initialStudentData) => ({
            ...prev,
            totalFees: stats.totalFees,
            paidFees: stats.paidFees,
            pendingFees: stats.pendingFees,
            studentId: stats.student.studentId || prev.studentId,
            trade: (stats.student as any)?.trade?.name || prev.trade,
            academicYear: stats.student.academicYear || prev.academicYear,
            joiningDate: stats.student.enrollmentDate ? new Date(stats.student.enrollmentDate).toISOString().split('T')[0] : prev.joiningDate,
          }));
        }
      } catch (e: any) {
        if (!ignore) setError(e?.message || 'Failed to load student stats');
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, [user.studentId]);
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl text-gray-900">Welcome, {user.name}!</h1>
          <p className="text-gray-600">Track your progress and manage your ITI journey.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Download ID Card
          </Button>
          <Button className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Class Schedule
          </Button>
        </div>
      </div>
      {error && <div className="text-sm text-red-600">{error}</div>}

      {/* Profile Card */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-600" />
            Student Profile
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-medium text-gray-700 mb-2">Personal Details</h3>
              <div className="space-y-1 text-sm">
                <p><span className="text-gray-500">Student ID:</span> {studentData.studentId}</p>
                <p><span className="text-gray-500">Name:</span> {user.name}</p>
                <p><span className="text-gray-500">Joining Date:</span> {studentData.joiningDate}</p>
              </div>
            </div>
            <div>
              <h3 className="font-medium text-gray-700 mb-2">Course Details</h3>
              <div className="space-y-1 text-sm">
                <p><span className="text-gray-500">Trade:</span> {studentData.trade}</p>
                <p><span className="text-gray-500">Academic Year:</span> {studentData.academicYear}</p>
                <p><span className="text-gray-500">Batch:</span> {studentData.batch}</p>
              </div>
            </div>
            <div>
              <h3 className="font-medium text-gray-700 mb-2">Progress</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Course Completion</span>
                  <span className="font-medium">{studentData.completionPercentage}%</span>
                </div>
                <Progress value={studentData.completionPercentage} className="h-2" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Fees</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">₹{studentData.totalFees.toLocaleString()}</div>
            <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
              <span className="text-green-600">Paid: ₹{studentData.paidFees.toLocaleString()}</span>
              <span className="text-orange-600">Pending: ₹{studentData.pendingFees.toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Enrolled Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{enrolledCourses.length}</div>
            <p className="text-xs text-muted-foreground">
              {enrolledCourses.filter(c => c.status === 'Completed').length} completed, 
              {enrolledCourses.filter(c => c.status === 'In Progress').length} in progress
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Pending Invoices</CardTitle>
            <FileText className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{recentInvoices.filter(i => i.status === 'Pending').length}</div>
            <p className="text-xs text-muted-foreground">
              Total amount: ₹{recentInvoices.filter(i => i.status === 'Pending')
                .reduce((sum, i) => sum + i.amount, 0).toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Course Progress & Recent Invoices */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Course Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Course Progress
            </CardTitle>
            <CardDescription>Your current progress in enrolled courses</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {enrolledCourses.map((course, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{course.name}</span>
                  <div className="flex items-center gap-2">
                    {course.status === 'Completed' ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <Clock className="h-4 w-4 text-orange-600" />
                    )}
                    <span className="text-sm text-gray-500">{course.progress}%</span>
                  </div>
                </div>
                <Progress value={course.progress} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Invoices */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Recent Invoices
            </CardTitle>
            <CardDescription>Your fee payment history and pending dues</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentInvoices.map((invoice, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0">
                  <div>
                    <p className="font-medium text-sm">{invoice.id}</p>
                    <p className="text-xs text-gray-500">{invoice.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">₹{invoice.amount.toLocaleString()}</p>
                    <Badge 
                      variant={invoice.status === 'Paid' ? 'secondary' : 'destructive'}
                      className="text-xs"
                    >
                      {invoice.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Invoices
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notifications & Updates
          </CardTitle>
          <CardDescription>Important messages and announcements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {notifications.map((notification, index) => (
              <div key={index} className="flex gap-3 p-3 rounded-lg bg-gray-50">
                <div className="flex-shrink-0 mt-0.5">
                  {notification.type === 'warning' ? (
                    <AlertCircle className="h-4 w-4 text-orange-500" />
                  ) : (
                    <Bell className="h-4 w-4 text-blue-500" />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{notification.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                  <span className="text-xs text-gray-400">{notification.time}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}