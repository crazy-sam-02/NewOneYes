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
import { DollarSign, Plus, Edit, Trash2, Search, IndianRupee } from 'lucide-react';
import { toast } from 'sonner';
import { api, FeeStructureDTO, TradeDTO } from '../../lib/api';

interface FeeStructure {
  _id?: string;
  id: number;
  trade: string;
  academicYear: string;
  tuitionFee: number;
  labFee: number;
  examFee: number;
  libraryFee: number;
  otherFees: number;
  totalFees: number;
  installments: number;
  status: 'Active' | 'Inactive';
  description: string;
}

export function FeesModule() {
  const [feeStructures, setFeeStructures] = useState<FeeStructure[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedFee, setSelectedFee] = useState<FeeStructure | null>(null);
  const [trades, setTrades] = useState<TradeDTO[]>([]);
  const [formData, setFormData] = useState({
    trade: '',
    academicYear: '2024-25',
    tuitionFee: '',
    labFee: '',
    examFee: '',
    libraryFee: '',
    otherFees: '',
    installments: '2',
    description: ''
  });
  const [editData, setEditData] = useState({
    trade: '',
    academicYear: '2024-25',
    tuitionFee: '',
    labFee: '',
    examFee: '',
    libraryFee: '',
    otherFees: '',
    installments: '2',
    description: '',
    status: 'Active' as 'Active'|'Inactive',
  });

  function mapFee(dto: FeeStructureDTO, idx: number): FeeStructure {
    const tradeName = dto.trade && typeof dto.trade === 'object' ? (dto.trade as TradeDTO).name : (typeof dto.trade === 'string' ? dto.trade : '');
    return {
      id: idx + 1,
      _id: dto._id,
      trade: tradeName,
      academicYear: dto.academicYear,
      tuitionFee: dto.tuitionFee,
      labFee: dto.labFee,
      examFee: dto.examFee,
      libraryFee: dto.libraryFee,
      otherFees: dto.otherFees,
      totalFees: dto.totalFees,
      installments: dto.installments,
      status: dto.status,
      description: dto.description || ''
    };
  }

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const [feeItems, tradeItems] = await Promise.all([
          api.fees.list(),
          api.trades.list(),
        ]);
        if (!ignore) {
          setFeeStructures(feeItems.map(mapFee));
          setTrades(tradeItems);
        }
      } catch (e: any) {
        if (!ignore) toast.error(e?.message || 'Failed to load fees/trades');
      }
    }
    load();
    return () => { ignore = true; };
  }, []);

  const filteredFeeStructures = feeStructures.filter(fee => 
    fee.trade.toLowerCase().includes(searchTerm.toLowerCase()) ||
    fee.academicYear.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const calculateTotal = () => {
    const tuition = parseInt(formData.tuitionFee) || 0;
    const lab = parseInt(formData.labFee) || 0;
    const exam = parseInt(formData.examFee) || 0;
    const library = parseInt(formData.libraryFee) || 0;
    const other = parseInt(formData.otherFees) || 0;
    return tuition + lab + exam + library + other;
  };

  const handleAddFeeStructure = async () => {
    try {
      const trade = trades.find(t => t.name === formData.trade);
      if (!trade || !trade._id) { toast.error('Please select a valid trade'); return; }
      const created = await api.fees.create({
        trade: trade._id,
        academicYear: formData.academicYear,
        tuitionFee: parseInt(formData.tuitionFee) || 0,
        labFee: parseInt(formData.labFee) || 0,
        examFee: parseInt(formData.examFee) || 0,
        libraryFee: parseInt(formData.libraryFee) || 0,
        otherFees: parseInt(formData.otherFees) || 0,
        installments: parseInt(formData.installments) || 1,
        status: 'Active',
        description: formData.description || undefined,
      });
      setFeeStructures(prev => [...prev, mapFee(created, prev.length)]);
      setShowAddDialog(false);
      setFormData({
        trade: '',
        academicYear: '2024-25',
        tuitionFee: '',
        labFee: '',
        examFee: '',
        libraryFee: '',
        otherFees: '',
        installments: '2',
        description: ''
      });
      toast.success('Fee structure added successfully!');
    } catch (e: any) {
      toast.error(e?.message || 'Failed to add fee structure');
    }
  };

  const handleDeleteFeeStructure = async (id: number) => {
    const fee = feeStructures.find(f => f.id === id);
    if (!fee || !fee._id) return;
    try {
      await api.fees.delete(fee._id);
      setFeeStructures(feeStructures.filter(f => f.id !== id));
      toast.success('Fee structure deleted successfully!');
    } catch (e: any) {
      toast.error(e?.message || 'Failed to delete fee structure');
    }
  };

  const openEditFee = (fee: FeeStructure) => {
    setSelectedFee(fee);
    setEditData({
      trade: fee.trade,
      academicYear: fee.academicYear,
      tuitionFee: String(fee.tuitionFee || ''),
      labFee: String(fee.labFee || ''),
      examFee: String(fee.examFee || ''),
      libraryFee: String(fee.libraryFee || ''),
      otherFees: String(fee.otherFees || ''),
      installments: String(fee.installments || '1'),
      description: fee.description || '',
      status: fee.status,
    });
    setShowEditDialog(true);
  };

  const handleUpdateFee = async () => {
    if (!selectedFee || !selectedFee._id) return;
    try {
      const trade = trades.find(t => t.name === editData.trade);
      const body: any = {
        academicYear: editData.academicYear,
        tuitionFee: parseInt(editData.tuitionFee) || 0,
        labFee: parseInt(editData.labFee) || 0,
        examFee: parseInt(editData.examFee) || 0,
        libraryFee: parseInt(editData.libraryFee) || 0,
        otherFees: parseInt(editData.otherFees) || 0,
        installments: parseInt(editData.installments) || 1,
        status: editData.status,
        description: editData.description || undefined,
      };
      if (trade && trade._id) body.trade = trade._id;
      const updated = await api.fees.update(selectedFee._id, body);
      setFeeStructures(prev => prev.map(f => f._id === selectedFee._id ? mapFee(updated, f.id - 1) : f));
      setShowEditDialog(false);
      toast.success('Fee structure updated successfully!');
    } catch (e: any) {
      toast.error(e?.message || 'Failed to update fee structure');
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl text-gray-900">Fees Structure Management</h1>
          <p className="text-gray-600">Define and manage fee structures for different trades and academic years.</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Fee Structure
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Fee Structure</DialogTitle>
              <DialogDescription>
                Define fee components for a trade course
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="trade">Trade/Course *</Label>
                  <Select value={formData.trade} onValueChange={(value: string) => setFormData({...formData, trade: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select trade" />
                    </SelectTrigger>
                    <SelectContent>
                      {trades.map(t => (
                        <SelectItem key={t._id} value={t.name}>{t.name}</SelectItem>
                      ))}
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

              <div className="border-t pt-4">
                <h3 className="font-medium mb-3">Fee Components</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="tuitionFee">Tuition Fee (₹) *</Label>
                    <Input 
                      id="tuitionFee" 
                      type="number" 
                      placeholder="8000"
                      value={formData.tuitionFee}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, tuitionFee: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="labFee">Lab Fee (₹)</Label>
                    <Input 
                      id="labFee" 
                      type="number" 
                      placeholder="2000"
                      value={formData.labFee}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, labFee: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="examFee">Exam Fee (₹)</Label>
                    <Input 
                      id="examFee" 
                      type="number" 
                      placeholder="1000"
                      value={formData.examFee}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, examFee: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="libraryFee">Library Fee (₹)</Label>
                    <Input 
                      id="libraryFee" 
                      type="number" 
                      placeholder="500"
                      value={formData.libraryFee}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, libraryFee: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="otherFees">Other Fees (₹)</Label>
                    <Input 
                      id="otherFees" 
                      type="number" 
                      placeholder="0"
                      value={formData.otherFees}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, otherFees: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="installments">Installments</Label>
                    <Select value={formData.installments} onValueChange={(value: string) => setFormData({...formData, installments: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 (Full Payment)</SelectItem>
                        <SelectItem value="2">2 Installments</SelectItem>
                        <SelectItem value="3">3 Installments</SelectItem>
                        <SelectItem value="4">4 Installments</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total Fees:</span>
                  <span className="text-2xl font-bold text-blue-600">₹{calculateTotal().toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description" 
                  placeholder="Additional notes or description for this fee structure"
                  value={formData.description}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowAddDialog(false)}>Cancel</Button>
                <Button onClick={handleAddFeeStructure}>Add Fee Structure</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Structures</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{feeStructures.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Active Structures</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{feeStructures.filter(f => f.status === 'Active').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Avg. Fee Amount</CardTitle>
            <IndianRupee className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">
              ₹{feeStructures.length > 0 ? Math.round(feeStructures.reduce((sum, f) => sum + f.totalFees, 0) / feeStructures.length).toLocaleString() : 0}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Revenue Potential</CardTitle>
            <IndianRupee className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">
              ₹{(feeStructures.reduce((sum, f) => sum + f.totalFees, 0)).toLocaleString()}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Table */}
      <Card>
        <CardHeader>
          <CardTitle>Fee Structures</CardTitle>
          <CardDescription>Manage fee components for all trades</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by trade or academic year..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Trade</TableHead>
                <TableHead>Academic Year</TableHead>
                <TableHead>Tuition</TableHead>
                <TableHead>Lab Fee</TableHead>
                <TableHead>Exam Fee</TableHead>
                <TableHead>Library</TableHead>
                <TableHead>Other</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Installments</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredFeeStructures.map((fee) => (
                <TableRow key={fee.id}>
                  <TableCell className="font-medium">{fee.trade}</TableCell>
                  <TableCell>{fee.academicYear}</TableCell>
                  <TableCell>₹{fee.tuitionFee.toLocaleString()}</TableCell>
                  <TableCell>₹{fee.labFee.toLocaleString()}</TableCell>
                  <TableCell>₹{fee.examFee.toLocaleString()}</TableCell>
                  <TableCell>₹{fee.libraryFee.toLocaleString()}</TableCell>
                  <TableCell>₹{fee.otherFees.toLocaleString()}</TableCell>
                  <TableCell className="font-bold">₹{fee.totalFees.toLocaleString()}</TableCell>
                  <TableCell>{fee.installments}</TableCell>
                  <TableCell>
                    <Badge variant={fee.status === 'Active' ? 'default' : 'secondary'}>
                      {fee.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => openEditFee(fee)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleDeleteFeeStructure(fee.id)}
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

      {/* Edit Fee Structure Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Fee Structure</DialogTitle>
            <DialogDescription>Modify fee components and academic year</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="editTrade">Trade/Course *</Label>
                <Select value={editData.trade} onValueChange={(value: string) => setEditData({...editData, trade: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select trade" />
                  </SelectTrigger>
                  <SelectContent>
                    {trades.map(t => (
                      <SelectItem key={t._id} value={t.name}>{t.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="editYear">Academic Year *</Label>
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

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Tuition Fee (₹)</Label>
                <Input type="number" value={editData.tuitionFee} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({...editData, tuitionFee: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Lab Fee (₹)</Label>
                <Input type="number" value={editData.labFee} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({...editData, labFee: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Exam Fee (₹)</Label>
                <Input type="number" value={editData.examFee} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({...editData, examFee: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Library Fee (₹)</Label>
                <Input type="number" value={editData.libraryFee} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({...editData, libraryFee: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Other Fees (₹)</Label>
                <Input type="number" value={editData.otherFees} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({...editData, otherFees: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Installments</Label>
                <Select value={editData.installments} onValueChange={(value: string) => setEditData({...editData, installments: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="2">2</SelectItem>
                    <SelectItem value="3">3</SelectItem>
                    <SelectItem value="4">4</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={editData.description} onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setEditData({...editData, description: e.target.value})} />
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowEditDialog(false)}>Cancel</Button>
              <Button onClick={handleUpdateFee}>Save Changes</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
