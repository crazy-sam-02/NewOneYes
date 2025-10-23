import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { FileText, Plus, Edit, Trash2, Search, Download, Eye, CheckCircle, Clock, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { api, InvoiceDTO, StudentDTO } from '../../lib/api';

interface Invoice {
  _id?: string;
  id: number;
  invoiceNumber: string;
  studentId: string;
  studentName: string;
  trade: string;
  academicYear: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  paidAmount: number;
  status: 'Paid' | 'Pending' | 'Overdue' | 'Partial';
  paymentMethod?: string;
  description: string;
}

function mapInvoice(dto: InvoiceDTO, idx: number): Invoice {
  const student: any = dto.student || {};
  const trade: any = dto.trade || {};
  return {
    _id: (dto as any)._id,
    id: idx + 1,
    invoiceNumber: dto.invoiceNumber,
    studentId: (student && typeof student === 'object' && 'studentId' in student) ? (student as any).studentId : (typeof dto.student === 'string' ? dto.student : ''),
    studentName: (student && typeof student === 'object' && 'name' in student) ? (student as any).name : '—',
    trade: (trade && typeof trade === 'object' && 'name' in trade) ? (trade as any).name : '—',
    academicYear: dto.academicYear,
    issueDate: dto.issueDate ? new Date(dto.issueDate).toISOString().split('T')[0] : '',
    dueDate: dto.dueDate ? new Date(dto.dueDate).toISOString().split('T')[0] : '',
    amount: dto.amount,
    paidAmount: dto.paidAmount,
    status: dto.status,
    paymentMethod: dto.paymentMethod,
    description: dto.description || ''
  };
}

export function InvoiceModule() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [formData, setFormData] = useState({
    studentId: '',
    studentName: '',
    trade: '',
    academicYear: '2024-25',
    amount: '',
    dueDate: '',
    description: ''
  });
  const [editData, setEditData] = useState({
    academicYear: '2024-25',
    amount: '',
    paidAmount: '',
    status: 'Pending' as Invoice['status'],
    dueDate: '',
    description: '',
  });

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const data = await api.invoices.list();
        if (!ignore) setInvoices(data.map(mapInvoice));
      } catch (e) {
        // Ignore for now; UI remains empty
      }
    }
    load();
    return () => { ignore = true; };
  }, []);

  const filteredInvoices = invoices.filter((invoice: Invoice) => 
    invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    invoice.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    invoice.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    invoice.trade.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddInvoice = async () => {
    try {
      // Find student by entered studentId
      const studentsRes = await api.students.list({ q: formData.studentId, limit: 1 });
      const stu: StudentDTO | undefined = studentsRes.items[0];
      if (!stu || !stu._id) {
        toast.error('Student not found. Enter a valid Student ID.');
        return;
      }
      const tradeField: any = stu.trade;
      const tradeId = tradeField && typeof tradeField === 'object' && tradeField._id ? tradeField._id : (typeof tradeField === 'string' && /^[a-fA-F0-9]{24}$/.test(tradeField) ? tradeField : undefined);
      const created = await api.invoices.create({
        student: stu._id,
        academicYear: formData.academicYear,
        amount: Number(formData.amount || 0),
        dueDate: formData.dueDate || undefined,
        description: formData.description || undefined,
        ...(tradeId ? { trade: tradeId } : {}),
      });
      const newInvoice = mapInvoice(created, invoices.length);
      setInvoices([...invoices, newInvoice]);
      setShowAddDialog(false);
      setFormData({
        studentId: '',
        studentName: '',
        trade: '',
        academicYear: '2024-25',
        amount: '',
        dueDate: '',
        description: ''
      });
      toast.success('Invoice created successfully!');
    } catch (e: any) {
      toast.error(e?.message || 'Failed to create invoice');
    }
  };

  const handleViewInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setShowViewDialog(true);
  };

  const handleDeleteInvoice = async (id: number) => {
    const inv = invoices.find((i: Invoice) => i.id === id);
    try {
      if (inv && inv._id) {
        await api.invoices.delete(inv._id);
      }
      setInvoices(invoices.filter((i: Invoice) => i.id !== id));
      toast.success('Invoice deleted successfully!');
    } catch (e: any) {
      toast.error(e?.message || 'Failed to delete invoice');
    }
  };

  const handleDownloadInvoice = (invoice: Invoice) => {
    toast.success(`Invoice ${invoice.invoiceNumber} downloaded!`);
  };

  const openEditInvoice = (inv: Invoice) => {
    setSelectedInvoice(inv);
    setEditData({
      academicYear: inv.academicYear,
      amount: String(inv.amount || ''),
      paidAmount: String(inv.paidAmount || ''),
      status: inv.status,
      dueDate: inv.dueDate || '',
      description: inv.description || '',
    });
    setShowEditDialog(true);
  };

  const handleUpdateInvoice = async () => {
    if (!selectedInvoice || !selectedInvoice._id) return;
    try {
      const updated = await api.invoices.update(selectedInvoice._id, {
        academicYear: editData.academicYear,
        amount: Number(editData.amount || 0),
        paidAmount: Number(editData.paidAmount || 0),
        status: editData.status,
        dueDate: editData.dueDate || undefined,
        description: editData.description || undefined,
      });
      setInvoices(prev => prev.map(i => i._id === selectedInvoice._id ? mapInvoice(updated, i.id - 1) : i));
      setShowEditDialog(false);
      toast.success('Invoice updated successfully!');
    } catch (e: any) {
      toast.error(e?.message || 'Failed to update invoice');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Paid':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'Pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'Overdue':
        return <XCircle className="h-4 w-4 text-red-600" />;
      case 'Partial':
        return <Clock className="h-4 w-4 text-orange-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl text-gray-900">Invoice Management</h1>
          <p className="text-gray-600">Generate, manage, and track student invoices and payments.</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Create Invoice
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Invoice</DialogTitle>
              <DialogDescription>
                Generate an invoice for student fee payment
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="studentId">Student ID *</Label>
                  <Input 
                    id="studentId" 
                    placeholder="e.g., STU2024001"
                    value={formData.studentId}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, studentId: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="studentName">Student Name *</Label>
                  <Input 
                    id="studentName" 
                    placeholder="e.g., Rajesh Kumar"
                    value={formData.studentName}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, studentName: e.target.value})}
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

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Invoice Amount (₹) *</Label>
                  <Input 
                    id="amount" 
                    type="number" 
                    placeholder="6000"
                    value={formData.amount}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, amount: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dueDate">Due Date *</Label>
                  <Input 
                    id="dueDate" 
                    type="date"
                    value={formData.dueDate}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, dueDate: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Input 
                  id="description" 
                  placeholder="e.g., First installment - Tuition and Lab fees"
                  value={formData.description}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowAddDialog(false)}>Cancel</Button>
                <Button onClick={handleAddInvoice}>Create Invoice</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Invoices</CardTitle>
            <FileText className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{invoices.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Paid Invoices</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{invoices.filter(i => i.status === 'Paid').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Pending Payment</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{invoices.filter(i => i.status === 'Pending' || i.status === 'Partial').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Revenue</CardTitle>
            <FileText className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">
              ₹{invoices.reduce((sum, i) => sum + i.paidAmount, 0).toLocaleString()}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Table */}
      <Card>
        <CardHeader>
          <CardTitle>Invoice Records</CardTitle>
          <CardDescription>View and manage all student invoices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by invoice number, student ID, name, or trade..."
                value={searchTerm}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice No.</TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Trade</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Paid</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInvoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{invoice.studentName}</p>
                      <p className="text-xs text-gray-500">{invoice.studentId}</p>
                    </div>
                  </TableCell>
                  <TableCell>{invoice.trade}</TableCell>
                  <TableCell>{invoice.issueDate}</TableCell>
                  <TableCell>{invoice.dueDate}</TableCell>
                  <TableCell>₹{invoice.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <span className={invoice.paidAmount >= invoice.amount ? 'text-green-600 font-medium' : 'text-gray-600'}>
                      ₹{invoice.paidAmount.toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(invoice.status)}
                      <Badge 
                        variant={
                          invoice.status === 'Paid' ? 'default' : 
                          invoice.status === 'Overdue' ? 'destructive' : 
                          'secondary'
                        }
                      >
                        {invoice.status}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleViewInvoice(invoice)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDownloadInvoice(invoice)}>
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => openEditInvoice(invoice)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleDeleteInvoice(invoice.id)}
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

      {/* View Invoice Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Invoice Details</DialogTitle>
            <DialogDescription>
              Complete invoice information
            </DialogDescription>
          </DialogHeader>
          {selectedInvoice && (
            <div className="space-y-4">
              <div className="border-b pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg">Cheyyar ITI</h3>
                    <p className="text-sm text-gray-600">Industrial Training Institute</p>
                    <p className="text-sm text-gray-600">Cheyyar, Tamil Nadu - 604407</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">{selectedInvoice.invoiceNumber}</p>
                    <Badge 
                      variant={
                        selectedInvoice.status === 'Paid' ? 'default' : 
                        selectedInvoice.status === 'Overdue' ? 'destructive' : 
                        'secondary'
                      }
                    >
                      {selectedInvoice.status}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-600">Student Name</Label>
                  <p className="font-medium">{selectedInvoice.studentName}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Student ID</Label>
                  <p className="font-medium">{selectedInvoice.studentId}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Trade/Course</Label>
                  <p className="font-medium">{selectedInvoice.trade}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Academic Year</Label>
                  <p className="font-medium">{selectedInvoice.academicYear}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Issue Date</Label>
                  <p className="font-medium">{selectedInvoice.issueDate}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Due Date</Label>
                  <p className="font-medium">{selectedInvoice.dueDate}</p>
                </div>
              </div>

              <div className="border-t pt-4">
                <Label className="text-gray-600">Description</Label>
                <p className="font-medium">{selectedInvoice.description}</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span>Invoice Amount:</span>
                  <span className="font-bold">₹{selectedInvoice.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Amount Paid:</span>
                  <span className="font-bold">₹{selectedInvoice.paidAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-red-600 border-t pt-2">
                  <span>Balance Due:</span>
                  <span className="font-bold">₹{(selectedInvoice.amount - selectedInvoice.paidAmount).toLocaleString()}</span>
                </div>
              </div>

              {selectedInvoice.paymentMethod && (
                <div>
                  <Label className="text-gray-600">Payment Method</Label>
                  <p className="font-medium">{selectedInvoice.paymentMethod}</p>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setShowViewDialog(false)}>Close</Button>
                <Button onClick={() => handleDownloadInvoice(selectedInvoice)}>
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Invoice Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Invoice</DialogTitle>
            <DialogDescription>Update amounts, status, due date, and academic year</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Academic Year</Label>
                <Select value={editData.academicYear} onValueChange={(v: string) => setEditData({ ...editData, academicYear: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2024-25">2024-25</SelectItem>
                    <SelectItem value="2025-26">2025-26</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Due Date</Label>
                <Input type="date" value={editData.dueDate} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({ ...editData, dueDate: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Amount (₹)</Label>
                <Input type="number" value={editData.amount} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({ ...editData, amount: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Paid Amount (₹)</Label>
                <Input type="number" value={editData.paidAmount} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({ ...editData, paidAmount: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={editData.status} onValueChange={(v: Invoice['status']) => setEditData({ ...editData, status: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Paid">Paid</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Overdue">Overdue</SelectItem>
                    <SelectItem value="Partial">Partial</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Input value={editData.description} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({ ...editData, description: e.target.value })} />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowEditDialog(false)}>Cancel</Button>
              <Button onClick={handleUpdateInvoice}>Save Changes</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
