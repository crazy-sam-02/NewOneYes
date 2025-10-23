import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Wrench, Plus, Edit, Trash2, Search, Users, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { api, TradeDTO } from '../../lib/api';
interface TradeUI {
  id: number;
  _id?: string;
  name: string;
  code: string;
  duration?: string;
  capacity: number;
  enrolled: number;
  fees: number;
  status: 'Active' | 'Inactive';
}

export function TradeModule() {
  const [trades, setTrades] = useState<TradeUI[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedTrade, setSelectedTrade] = useState<TradeUI | null>(null);
  const [formData, setFormData] = useState({ name: '', code: '', duration: '1 Year', capacity: '', fees: '' });
  const [editData, setEditData] = useState({ name: '', code: '', duration: '1 Year', capacity: '', fees: '', status: 'Active' as 'Active'|'Inactive' });

  function mapTrade(dto: TradeDTO, idx: number): TradeUI {
    return {
      id: idx + 1,
      _id: dto._id,
      name: dto.name,
      code: dto.code || '',
      duration: (dto as any).duration || '1 Year',
      capacity: (dto as any).capacity ?? 0,
      enrolled: (dto as any).enrolled ?? 0,
      fees: (dto as any).fees ?? 0,
      status: (dto as any).status || 'Active',
    };
  }

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const items = await api.trades.list();
        if (!ignore) setTrades(items.map(mapTrade));
      } catch (e: any) {
        if (!ignore) setError(e?.message || 'Failed to load trades');
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, []);

  const filteredTrades = trades.filter((trade: TradeUI) => 
    trade.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trade.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateTrade = async () => {
    try {
      const created = await api.trades.create({
        name: formData.name,
        code: formData.code,
        duration: formData.duration,
        capacity: Number(formData.capacity || 0),
        fees: Number(formData.fees || 0),
        status: 'Active',
      } as any);
      setTrades(prev => [...prev, mapTrade(created, prev.length)]);
      setShowAddDialog(false);
      setFormData({ name: '', code: '', duration: '1 Year', capacity: '', fees: '' });
      toast.success('Trade created');
    } catch (e: any) {
      toast.error(e?.message || 'Failed to create trade');
    }
  };

  const handleDeleteTrade = async (rowId: number) => {
    const t = trades.find(x => x.id === rowId);
    if (!t || !t._id) return;
    try {
      await api.trades.delete(t._id);
      setTrades(trades.filter(x => x.id !== rowId));
      toast.success('Trade deleted');
    } catch (e: any) {
      toast.error(e?.message || 'Failed to delete trade');
    }
  };

  const openEditTrade = (t: TradeUI) => {
    setSelectedTrade(t);
    setEditData({
      name: t.name,
      code: t.code,
      duration: t.duration || '1 Year',
      capacity: String(t.capacity ?? ''),
      fees: String(t.fees ?? ''),
      status: t.status,
    });
    setShowEditDialog(true);
  };

  const handleUpdateTrade = async () => {
    if (!selectedTrade || !selectedTrade._id) return;
    try {
      const updated = await api.trades.update(selectedTrade._id, {
        name: editData.name,
        code: editData.code,
        duration: editData.duration,
        capacity: Number(editData.capacity || 0),
        fees: Number(editData.fees || 0),
        status: editData.status,
      } as any);
      setTrades(prev => prev.map(t => t._id === selectedTrade._id ? mapTrade(updated, t.id - 1) : t));
      setShowEditDialog(false);
      toast.success('Trade updated');
    } catch (e: any) {
      toast.error(e?.message || 'Failed to update trade');
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl text-gray-900">Trade Management</h1>
          <p className="text-gray-600">Manage trade courses, capacity, fees, and enrollment.</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add New Trade
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Trade</DialogTitle>
              <DialogDescription>
                Create a new trade course with details and fee structure.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tradeName">Trade Name</Label>
                  <Input id="tradeName" placeholder="e.g., Computer Operator" value={formData.name} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tradeCode">Trade Code</Label>
                  <Input id="tradeCode" placeholder="e.g., COP" value={formData.code} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, code: e.target.value})} />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration</Label>
                  <Input id="duration" placeholder="e.g., 1 Year" value={formData.duration} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, duration: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="capacity">Capacity</Label>
                  <Input id="capacity" type="number" placeholder="30" value={formData.capacity} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, capacity: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fees">Course Fees</Label>
                  <Input id="fees" type="number" placeholder="12000" value={formData.fees} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, fees: e.target.value})} />
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowAddDialog(false)}>Cancel</Button>
                <Button onClick={handleCreateTrade}>Create Trade</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Trades</CardTitle>
            <Wrench className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{trades.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Active Trades</CardTitle>
            <Wrench className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{trades.filter((t: TradeUI) => t.status === 'Active').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Capacity</CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{trades.reduce((sum: number, t: TradeUI) => sum + (t.capacity||0), 0)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Enrolled</CardTitle>
            <Users className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{trades.reduce((sum: number, t: TradeUI) => sum + (t.enrolled||0), 0)}</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Trades Management</CardTitle>
          <CardDescription>View, add, edit, and manage trade courses</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search trades..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Table */}
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Trade Name</TableHead>
                <TableHead>Code</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Enrolled</TableHead>
                <TableHead>Fees</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTrades.map((trade) => (
                <TableRow key={trade.id}>
                  <TableCell className="font-medium">{trade.name}</TableCell>
                  <TableCell>{trade.code}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {trade.duration}
                    </div>
                  </TableCell>
                  <TableCell>{trade.capacity}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span>{trade.enrolled}</span>
                      <div className="w-16 bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-blue-600 h-1.5 rounded-full" 
                          style={{ width: `${(trade.enrolled / trade.capacity) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>₹{trade.fees.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={trade.status === 'Active' ? 'default' : 'secondary'}>
                      {trade.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => openEditTrade(trade)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => handleDeleteTrade(trade.id)}>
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

      {/* Edit Trade Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Trade</DialogTitle>
            <DialogDescription>Update course details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="editName">Trade Name</Label>
                <Input id="editName" value={editData.name} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({ ...editData, name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editCode">Trade Code</Label>
                <Input id="editCode" value={editData.code} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({ ...editData, code: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="editDuration">Duration</Label>
                <Input id="editDuration" value={editData.duration} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({ ...editData, duration: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editCapacity">Capacity</Label>
                <Input id="editCapacity" type="number" value={editData.capacity} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({ ...editData, capacity: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editFees">Course Fees</Label>
                <Input id="editFees" type="number" value={editData.fees} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditData({ ...editData, fees: e.target.value })} />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowEditDialog(false)}>Cancel</Button>
              <Button onClick={handleUpdateTrade}>Save Changes</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}