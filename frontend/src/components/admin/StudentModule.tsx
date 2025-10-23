import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { Users, Plus, Edit, Trash2, Search, Eye, Phone, Mail, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { api, StudentDTO } from '../../lib/api';

interface Student {
  id: number;
  _id?: string; // backend ObjectId for CRUD
  studentId: string;
  name: string;
  email: string;
  phone: string;
  trade: string;
  academicYear: string;
  enrollmentDate: string;
  status: 'Active' | 'Graduated' | 'Suspended';
  address: string;
  dateOfBirth: string;
  guardian: string;
  guardianPhone: string;
  fees: number;
  feesPaid: number;
}

export function StudentModule() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [editData, setEditData] = useState({
    name: '',
    email: '',
    phone: '',
    trade: '',
    academicYear: '2024-25',
    dateOfBirth: '',
    address: '',
    guardian: '',
    guardianPhone: '',
    fees: ''
  });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    trade: '',
    academicYear: '2024-25',
    dateOfBirth: '',
    address: '',
    guardian: '',
    guardianPhone: '',
    fees: ''
  });

  function mapStudent(dto: StudentDTO, idx: number): Student {
    const tradeName = (dto.trade && typeof dto.trade === 'object') ? (dto.trade as any).name : (typeof dto.trade === 'string' ? dto.trade : '');
    return {
      id: idx + 1,
      _id: dto._id,
      studentId: dto.studentId,
      name: dto.name,
      email: dto.email || '',
      phone: dto.phone || '',
      trade: tradeName || '',
      academicYear: dto.academicYear,
      enrollmentDate: dto.enrollmentDate ? String(dto.enrollmentDate).slice(0,10) : '',
      status: dto.status,
      address: dto.address || '',
      dateOfBirth: dto.dateOfBirth ? String(dto.dateOfBirth).slice(0,10) : '',
      guardian: dto.guardian || '',
      guardianPhone: dto.guardianPhone || '',
      fees: dto.fees || 0,
      feesPaid: dto.feesPaid || 0,
    };
  }

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const res = await api.students.list({ page: 1, limit: 100 });
        if (!ignore) setStudents(res.items.map(mapStudent));
      } catch (e: any) {
        if (!ignore) setError(e?.message || 'Failed to load students');
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, []);

  const filteredStudents = students.filter((student: Student) => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.trade.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddStudent = async () => {
    try {
      const created = await api.students.create({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        trade: formData.trade, // name accepted by backend
        academicYear: formData.academicYear,
        dateOfBirth: formData.dateOfBirth,
        address: formData.address,
        guardian: formData.guardian,
        guardianPhone: formData.guardianPhone,
        fees: Number(formData.fees || 0),
        status: 'Active',
      } as any);
      const newStudent = mapStudent(created as any, students.length);
      setStudents([...students, newStudent]);
      setShowAddDialog(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        trade: '',
        academicYear: '2024-25',
        dateOfBirth: '',
        address: '',
        guardian: '',
        guardianPhone: '',
        fees: ''
      });
      toast.success('Student added successfully!');
    } catch (e: any) {
      toast.error(e?.message || 'Failed to add student');
    }
  };

  const handleViewStudent = (student: Student) => {
    setSelectedStudent(student);
    setShowViewDialog(true);
  };

  const openEditStudent = (student: Student) => {
    setSelectedStudent(student);
    setEditData({
      name: student.name,
      email: student.email,
      phone: student.phone,
      trade: student.trade,
      academicYear: student.academicYear,
      dateOfBirth: student.dateOfBirth,
      address: student.address,
      guardian: student.guardian,
      guardianPhone: student.guardianPhone,
      fees: String(student.fees ?? '')
    });
    setShowEditDialog(true);
  };

  const handleUpdateStudent = async () => {
    if (!selectedStudent || !selectedStudent._id) return;
    try {
      const updated = await api.students.update(selectedStudent._id, {
        name: editData.name,
        email: editData.email,
        phone: editData.phone,
        trade: editData.trade,
        academicYear: editData.academicYear,
        dateOfBirth: editData.dateOfBirth,
        address: editData.address,
        guardian: editData.guardian,
        guardianPhone: editData.guardianPhone,
        fees: Number(editData.fees || 0)
      } as any);
      // Merge into local list
      setStudents(prev => prev.map(s => s.id === selectedStudent.id ? mapStudent(updated as any, s.id - 1) : s));
      setShowEditDialog(false);
      toast.success('Student updated');
    } catch (e: any) {
      toast.error(e?.message || 'Failed to update student');
    }
  };

  const handleDeleteStudent = async (id: number) => {
    const s = students.find((x: Student) => x.id === id);
    if (!s || !s._id) { toast.error('Unable to delete student'); return; }
    try {
      await api.students.delete(s._id);
      setStudents(students.filter((st: Student) => st.id !== id));
      toast.success('Student deleted successfully!');
    } catch (e: any) {
      toast.error(e?.message || 'Failed to delete student');
    }
  };

  return (
    <div className="p-6 space-y-6">
      {error && (
        <div className="text-sm text-red-600">{error}</div>
      )}
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl text-gray-900">Student Management</h1>
          <p className="text-gray-600">Manage student records, enrollment, and academic information.</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Student
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Student</DialogTitle>
              <DialogDescription>
                Enter student details to create a new enrollment record.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input 
                    id="name" 
                    placeholder="e.g., Rajesh Kumar"
                    value={formData.name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth *</Label>
                  <Input 
                    id="dob" 
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, dateOfBirth: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="student@email.com"
                    value={formData.email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input 
                    id="phone" 
                    placeholder="9876543210"
                    value={formData.phone}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="trade">Trade/Course *</Label>
                  <Select value={formData.trade} onValueChange={(value: string) => setFormData({...formData, trade: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select trade" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Electrician">Electrician</SelectItem>
                      <SelectItem value="Fitter">Fitter</SelectItem>
                      <SelectItem value="Welder">Welder</SelectItem>
                      <SelectItem value="Turner">Turner</SelectItem>
                      <SelectItem value="Machinist">Machinist</SelectItem>
                      <SelectItem value="Motor Mechanic">Motor Mechanic</SelectItem>
                      <SelectItem value="Refrigeration & AC">Refrigeration & AC</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="academicYear">Academic Year *</Label>
                  <Select value={formData.academicYear} onValueChange={(value: string) => setFormData({...formData, academicYear: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024-25">2024-25</SelectItem>
                      <SelectItem value="2025-26">2025-26</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address *</Label>
                <Textarea 
                  id="address" 
                  placeholder="Enter complete address"
                  value={formData.address}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({...formData, address: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="guardian">Guardian Name *</Label>
                  <Input 
                    id="guardian" 
                    placeholder="Parent/Guardian name"
                    value={formData.guardian}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, guardian: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guardianPhone">Guardian Phone *</Label>
                  <Input 
                    id="guardianPhone" 
                    placeholder="9876543210"
                    value={formData.guardianPhone}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, guardianPhone: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fees">Course Fees (₹) *</Label>
                <Input 
                  id="fees" 
                  type="number" 
                  placeholder="12000"
                  value={formData.fees}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, fees: e.target.value})}
                />
              </div>

              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowAddDialog(false)}>Cancel</Button>
                <Button onClick={handleAddStudent}>Add Student</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Students</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{students.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Active Students</CardTitle>
            <Users className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{students.filter((s: Student) => s.status === 'Active').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Graduated</CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{students.filter((s: Student) => s.status === 'Graduated').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">This Year</CardTitle>
            <Users className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{students.filter((s: Student) => s.academicYear === '2024-25').length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Table */}
      <Card>
        <CardHeader>
          <CardTitle>Student Records</CardTitle>
          <CardDescription>View and manage all student enrollments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                placeholder="Search by name, ID, email, or trade..."
                value={searchTerm}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Trade</TableHead>
                <TableHead>Academic Year</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Fees Status</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student) => (
                <TableRow key={student.id}>
                  <TableCell className="font-medium">{student.studentId}</TableCell>
                  <TableCell>{student.name}</TableCell>
                  <TableCell>{student.trade}</TableCell>
                  <TableCell>{student.academicYear}</TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1 text-sm">
                      <div className="flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {student.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <span className="text-sm">₹{student.feesPaid.toLocaleString()} / ₹{student.fees.toLocaleString()}</span>
                      <div className="w-24 bg-gray-200 rounded-full h-1.5">
                        <div 
                          className={`h-1.5 rounded-full ${student.feesPaid >= student.fees ? 'bg-green-600' : 'bg-yellow-600'}`}
                          style={{ width: `${(student.feesPaid / student.fees) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={student.status === 'Active' ? 'default' : student.status === 'Graduated' ? 'secondary' : 'destructive'}>
                      {student.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleViewStudent(student)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => openEditStudent(student)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleDeleteStudent(student.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* View Student Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Student Details</DialogTitle>
            <DialogDescription>
              Complete information for {selectedStudent?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedStudent && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-600">Student ID</Label>
                  <p className="font-medium">{selectedStudent.studentId}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Full Name</Label>
                  <p className="font-medium">{selectedStudent.name}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-600">Date of Birth</Label>
                  <p className="font-medium">{selectedStudent.dateOfBirth}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Enrollment Date</Label>
                  <p className="font-medium">{selectedStudent.enrollmentDate}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-600" />
                  <div>
                    <Label className="text-gray-600">Email</Label>
                    <p className="font-medium">{selectedStudent.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-600" />
                  <div>
                    <Label className="text-gray-600">Phone</Label>
                    <p className="font-medium">{selectedStudent.phone}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-gray-600 mt-1" />
                <div className="flex-1">
                  <Label className="text-gray-600">Address</Label>
                  <p className="font-medium">{selectedStudent.address}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-600">Trade/Course</Label>
                  <p className="font-medium">{selectedStudent.trade}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Academic Year</Label>
                  <p className="font-medium">{selectedStudent.academicYear}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-600">Guardian Name</Label>
                  <p className="font-medium">{selectedStudent.guardian}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Guardian Phone</Label>
                  <p className="font-medium">{selectedStudent.guardianPhone}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label className="text-gray-600">Total Fees</Label>
                  <p className="font-medium">₹{selectedStudent.fees.toLocaleString()}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Fees Paid</Label>
                  <p className="font-medium text-green-600">₹{selectedStudent.feesPaid.toLocaleString()}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Balance</Label>
                  <p className="font-medium text-red-600">₹{(selectedStudent.fees - selectedStudent.feesPaid).toLocaleString()}</p>
                </div>
              </div>

              <div>
                <Label className="text-gray-600">Status</Label>
                <div className="mt-1">
                  <Badge variant={selectedStudent.status === 'Active' ? 'default' : selectedStudent.status === 'Graduated' ? 'secondary' : 'destructive'}>
                    {selectedStudent.status}
                  </Badge>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Student Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Student</DialogTitle>
            <DialogDescription>Update student details.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="ename">Full Name *</Label>
                <Input id="ename" value={editData.name} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({...editData, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edob">Date of Birth *</Label>
                <Input id="edob" type="date" value={editData.dateOfBirth} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({...editData, dateOfBirth: e.target.value})} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="eemail">Email *</Label>
                <Input id="eemail" type="email" value={editData.email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({...editData, email: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ephone">Phone *</Label>
                <Input id="ephone" value={editData.phone} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({...editData, phone: e.target.value})} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="etrade">Trade *</Label>
                <Select value={editData.trade} onValueChange={(value: string) => setEditData({...editData, trade: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select trade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Electrician">Electrician</SelectItem>
                    <SelectItem value="Fitter">Fitter</SelectItem>
                    <SelectItem value="Welder">Welder</SelectItem>
                    <SelectItem value="Turner">Turner</SelectItem>
                    <SelectItem value="Machinist">Machinist</SelectItem>
                    <SelectItem value="Motor Mechanic">Motor Mechanic</SelectItem>
                    <SelectItem value="Refrigeration & AC">Refrigeration & AC</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="eay">Academic Year *</Label>
                <Select value={editData.academicYear} onValueChange={(value: string) => setEditData({...editData, academicYear: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2024-25">2024-25</SelectItem>
                    <SelectItem value="2025-26">2025-26</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="eaddress">Address *</Label>
              <Textarea id="eaddress" value={editData.address} onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setEditData({...editData, address: e.target.value})} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="eguardian">Guardian *</Label>
                <Input id="eguardian" value={editData.guardian} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({...editData, guardian: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="eguardianPhone">Guardian Phone *</Label>
                <Input id="eguardianPhone" value={editData.guardianPhone} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({...editData, guardianPhone: e.target.value})} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="efees">Course Fees (₹) *</Label>
              <Input id="efees" type="number" value={editData.fees} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({...editData, fees: e.target.value})} />
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowEditDialog(false)}>Cancel</Button>
              <Button onClick={handleUpdateStudent}>Save Changes</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
