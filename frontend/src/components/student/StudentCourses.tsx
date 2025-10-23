import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { BookOpen, CheckCircle, Clock, Calendar } from 'lucide-react';

interface User {
  id: string;
  username: string;
  role: 'admin' | 'guest' | 'student';
  name: string;
}

interface StudentCoursesProps {
  user: User;
}

const courses = [
  {
    id: 1,
    name: 'Basic Electrical Theory',
    code: 'ELE-101',
    instructor: 'Prof. Rajesh Kumar',
    progress: 85,
    status: 'In Progress',
    totalLessons: 20,
    completedLessons: 17,
    nextClass: '2024-07-22 10:00 AM'
  },
  {
    id: 2,
    name: 'Wiring Techniques',
    code: 'ELE-102',
    instructor: 'Prof. Suresh Patel',
    progress: 70,
    status: 'In Progress',
    totalLessons: 15,
    completedLessons: 10,
    nextClass: '2024-07-23 2:00 PM'
  },
  {
    id: 3,
    name: 'Motor Controls',
    code: 'ELE-103',
    instructor: 'Prof. Anita Sharma',
    progress: 100,
    status: 'Completed',
    totalLessons: 12,
    completedLessons: 12,
    nextClass: 'Completed'
  },
  {
    id: 4,
    name: 'Safety Protocols',
    code: 'ELE-104',
    instructor: 'Prof. Vijay Singh',
    progress: 45,
    status: 'In Progress',
    totalLessons: 18,
    completedLessons: 8,
    nextClass: '2024-07-24 11:00 AM'
  }
];

export function StudentCourses({ user }: StudentCoursesProps) {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl text-gray-900">My Courses</h1>
          <p className="text-gray-600">Track your progress in enrolled courses and view upcoming classes.</p>
        </div>
      </div>

      {/* Course Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Overall Progress
          </CardTitle>
          <CardDescription>Your progress across all enrolled courses</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl text-blue-600 mb-1">{courses.length}</div>
              <p className="text-sm text-gray-600">Total Courses</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl text-green-600 mb-1">
                {courses.filter(c => c.status === 'Completed').length}
              </div>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl text-orange-600 mb-1">
                {courses.filter(c => c.status === 'In Progress').length}
              </div>
              <p className="text-sm text-gray-600">In Progress</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl text-purple-600 mb-1">
                {Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / courses.length)}%
              </div>
              <p className="text-sm text-gray-600">Avg Progress</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Course Cards */}
      <div className="grid gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {course.status === 'Completed' ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <Clock className="h-5 w-5 text-orange-600" />
                    )}
                    {course.name}
                  </CardTitle>
                  <CardDescription>
                    {course.code} • Instructor: {course.instructor}
                  </CardDescription>
                </div>
                <Badge variant={course.status === 'Completed' ? 'default' : 'secondary'}>
                  {course.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <Progress value={course.progress} className="h-2" />
                <div className="text-xs text-gray-500">
                  {course.completedLessons} of {course.totalLessons} lessons completed
                </div>
              </div>

              {/* Next Class Info */}
              {course.status !== 'Completed' && (
                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  <div>
                    <p className="text-sm font-medium">Next Class</p>
                    <p className="text-xs text-gray-600">{course.nextClass}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}