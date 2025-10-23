import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { User, Edit, Save, Phone, Mail, MapPin, Calendar, BookOpen } from 'lucide-react';
import { toast } from 'sonner';
import { api, StudentDTO } from '../../lib/api';

interface User {
  id: string;
  username: string;
  role: 'admin' | 'guest' | 'student';
  name: string;
}

interface StudentProfileProps {
  user: User;
}

const emptyProfile = {
  studentId: '',
  name: '',
  email: '',
  phone: '',
  address: '',
  dateOfBirth: '',
  joiningDate: '',
  trade: '',
  academicYear: '',
  batch: '',
  fatherName: '',
  motherName: '',
  emergencyContact: '',
  bloodGroup: '',
  category: ''
};

export function StudentProfile({ user }: StudentProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(emptyProfile);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const me = await api.students.me();
        if (ignore) return;
        const dob = me.dateOfBirth ? new Date(me.dateOfBirth as any).toISOString().split('T')[0] : '';
        const enroll = me.enrollmentDate ? new Date(me.enrollmentDate as any).toISOString().split('T')[0] : '';
        setFormData({
          studentId: me.studentId,
          name: me.name,
          email: me.email || '',
          phone: me.phone || '',
          address: me.address || '',
          dateOfBirth: dob,
          joiningDate: enroll,
          trade: typeof me.trade === 'object' && me.trade ? (me.trade as any).name : (typeof me.trade === 'string' ? me.trade : ''),
          academicYear: me.academicYear,
          batch: '',
          fatherName: me.guardian || '',
          motherName: '',
          emergencyContact: me.guardianPhone || '',
          bloodGroup: '',
          category: 'General',
        });
      } catch (e: any) {
        toast.error(e?.message || 'Failed to load profile');
      }
    }
    load();
    return () => { ignore = true; };
  }, []);

  const handleSave = async () => {
    try {
      const payload: Partial<StudentDTO> = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        dateOfBirth: formData.dateOfBirth ? new Date(formData.dateOfBirth).toISOString() as any : undefined,
        guardian: formData.fatherName || undefined,
        guardianPhone: formData.emergencyContact || undefined,
      };
      const updated = await api.students.updateMe(payload);
      toast.success('Profile updated');
      setIsEditing(false);
      // reflect changes from server (e.g., normalized values)
      const dob = updated.dateOfBirth ? new Date(updated.dateOfBirth as any).toISOString().split('T')[0] : '';
      const enroll = updated.enrollmentDate ? new Date(updated.enrollmentDate as any).toISOString().split('T')[0] : '';
      setFormData({
        ...formData,
        name: updated.name,
        email: updated.email || '',
        phone: updated.phone || '',
        address: updated.address || '',
        dateOfBirth: dob,
        joiningDate: enroll,
        fatherName: updated.guardian || '',
        emergencyContact: updated.guardianPhone || '',
      });
    } catch (e: any) {
      toast.error(e?.message || 'Failed to update profile');
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl text-gray-900">My Profile</h1>
          <p className="text-gray-600">View and update your personal information and academic details.</p>
        </div>
        <Button 
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className="flex items-center gap-2"
        >
          {isEditing ? <Save className="h-4 w-4" /> : <Edit className="h-4 w-4" />}
          {isEditing ? 'Save Changes' : 'Edit Profile'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="lg:col-span-1">
          <CardHeader className="text-center">
            <Avatar className="h-24 w-24 mx-auto mb-4">
              <AvatarFallback className="bg-blue-100 text-blue-600 text-2xl">
                {user.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <CardTitle>{formData.name}</CardTitle>
            <CardDescription>{formData.studentId}</CardDescription>
            <div className="flex justify-center gap-2 mt-4">
              <Badge variant="default">{formData.trade}</Badge>
              <Badge variant="outline">{formData.academicYear}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Batch</p>
                  <p className="font-medium">{formData.batch}</p>
                </div>
                <div>
                  <p className="text-gray-500">Blood Group</p>
                  <p className="font-medium">{formData.bloodGroup}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Personal Information
            </CardTitle>
            <CardDescription>Your personal details and contact information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="studentId">Student ID</Label>
                <Input
                  id="studentId"
                  value={formData.studentId}
                  disabled={true}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  value={formData.category}
                  disabled={true}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                disabled={!isEditing}
              />
            </div>
          </CardContent>
        </Card>

        {/* Family Information */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Family Information</CardTitle>
            <CardDescription>Parent and emergency contact details</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fatherName">Father's Name</Label>
                <Input
                  id="fatherName"
                  value={formData.fatherName}
                  onChange={(e) => setFormData({...formData, fatherName: e.target.value})}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="motherName">Mother's Name</Label>
                <Input
                  id="motherName"
                  value={formData.motherName}
                  onChange={(e) => setFormData({...formData, motherName: e.target.value})}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergencyContact">Emergency Contact</Label>
                <Input
                  id="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={(e) => setFormData({...formData, emergencyContact: e.target.value})}
                  disabled={!isEditing}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Academic Information */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Academic Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-sm text-gray-500">Trade</Label>
              <p className="font-medium">{formData.trade}</p>
            </div>
            <div>
              <Label className="text-sm text-gray-500">Academic Year</Label>
              <p className="font-medium">{formData.academicYear}</p>
            </div>
            <div>
              <Label className="text-sm text-gray-500">Batch</Label>
              <p className="font-medium">{formData.batch}</p>
            </div>
            <div>
              <Label className="text-sm text-gray-500">Joining Date</Label>
              <p className="font-medium">{formData.joiningDate}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Commonly used profile-related actions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-16 flex flex-col gap-2">
              <Phone className="h-5 w-5" />
              Update Contact
            </Button>
            <Button variant="outline" className="h-16 flex flex-col gap-2">
              <Mail className="h-5 w-5" />
              Change Email
            </Button>
            <Button variant="outline" className="h-16 flex flex-col gap-2">
              <MapPin className="h-5 w-5" />
              Update Address
            </Button>
            <Button variant="outline" className="h-16 flex flex-col gap-2">
              <Calendar className="h-5 w-5" />
              View Schedule
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}