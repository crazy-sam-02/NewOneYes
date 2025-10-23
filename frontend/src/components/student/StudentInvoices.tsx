import React, { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { FileText, Download, Eye, DollarSign } from 'lucide-react';
import { api, InvoiceDTO } from '../../lib/api';

interface User { id: string; username: string; role: 'admin' | 'guest' | 'student'; name: string; studentId?: string }

interface StudentInvoicesProps {
  user: User;
}

export function StudentInvoices({ user }: StudentInvoicesProps) {
  const [items, setItems] = useState<InvoiceDTO[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let ignore = false;
    async function load() {
      if (!user.studentId) { setItems([]); return; }
      try {
        const data = await api.invoices.list({ studentId: user.studentId });
        if (!ignore) setItems(data);
      } catch (e: any) {
        if (!ignore) setError(e?.message || 'Failed to load invoices');
      }
    }
    load();
    return () => { ignore = true; };
  }, [user.studentId]);

  const totals = useMemo(() => {
    const inv: InvoiceDTO[] = items || [];
    const totalAmount = inv.reduce((s: number, i: InvoiceDTO) => s + (i.amount || 0), 0);
    const paidAmount = inv.reduce((s: number, i: InvoiceDTO) => s + (i.paidAmount || 0), 0);
    const pendingAmount = totalAmount - paidAmount;
    return { totalAmount, paidAmount, pendingAmount };
  }, [items]);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl text-gray-900">My Invoices</h1>
          <p className="text-gray-600">View your fee invoices, payment history, and download receipts.</p>
        </div>
        <Button className="flex items-center gap-2" disabled={!items?.length}>
          <Download className="h-4 w-4" />
          Download All Receipts
        </Button>
      </div>
      {error && (
        <div className="text-sm text-red-600">{error}</div>
      )}

      {/* Payment Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Fees</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">₹{totals.totalAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Total course fees
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Amount Paid</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">₹{totals.paidAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {(items || []).filter(inv => inv.status === 'Paid').length} payments completed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Pending Amount</CardTitle>
            <DollarSign className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-orange-600">₹{totals.pendingAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {(items || []).filter(inv => inv.status === 'Pending').length} payments pending
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Invoices Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Invoice History
          </CardTitle>
          <CardDescription>Complete list of your fee invoices and payment status</CardDescription>
        </CardHeader>
        <CardContent>
          {!items && <div className="text-sm text-gray-500">Loading invoices...</div>}
          {items && items.length === 0 && <div className="text-sm text-gray-500">No invoices found.</div>}
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(items || []).map((invoice) => (
                <TableRow key={invoice._id}>
                  <TableCell className="font-mono text-sm">{invoice.invoiceNumber}</TableCell>
                  <TableCell>{invoice.description || '-'}</TableCell>
                  <TableCell>{invoice.issueDate ? new Date(invoice.issueDate).toLocaleDateString() : '-'}</TableCell>
                  <TableCell>{invoice.dueDate ? new Date(invoice.dueDate).toLocaleDateString() : '-'}</TableCell>
                  <TableCell className="font-medium">₹{(invoice.amount || 0).toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={invoice.status === 'Paid' ? 'default' : invoice.status === 'Overdue' ? 'destructive' : 'secondary'}>
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" title="View">
                        <Eye className="h-4 w-4" />
                      </Button>
                      {invoice.status === 'Paid' && (
                        <Button variant="ghost" size="sm" title="Download Receipt">
                          <Download className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Pending Payments Alert */}
      {totals.pendingAmount > 0 && (
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <FileText className="h-5 w-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-orange-900">Pending Payments</h3>
                <p className="text-sm text-orange-700">
                  You have ₹{totals.pendingAmount.toLocaleString()} in pending payments. Please make payment before the due date to avoid late fees.
                </p>
              </div>
              <Button variant="outline" className="border-orange-200 text-orange-700 hover:bg-orange-100">
                Pay Now
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}