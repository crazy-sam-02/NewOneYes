import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { BarChart3, Download, FileText, Users, DollarSign, Calendar, TrendingUp, PieChart as PieChartIcon } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { toast } from 'sonner';
import { api } from '../../lib/api';
type EnrollmentPoint = { month: string; students: number };
type RevenuePoint = { month: string; revenue: number; target: number };
type TradeDistributionPoint = { name: string; value: number; students: number };
type FeeCollectionPoint = { trade: string; collected: number; pending: number };

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export function ReportsModule() {
  const [reportType, setReportType] = useState('student');
  const [academicYear, setAcademicYear] = useState('2024-25');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [summary, setSummary] = useState<{ totalStudents: number; activeTrades: number; invoicesThisMonth: number; feesToday: number } | null>(null);
  const [enrollmentTrend, setEnrollmentTrend] = useState<EnrollmentPoint[]>([]);
  const [revenueData, setRevenueData] = useState<RevenuePoint[]>([]);
  const [tradeDistributionData, setTradeDistributionData] = useState<TradeDistributionPoint[]>([]);
  const [feeCollectionData, setFeeCollectionData] = useState<FeeCollectionPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const [admin, enroll, revenue, distribution, fees] = await Promise.all([
          api.stats.admin(),
          api.stats.enrollmentTrend(),
          api.stats.reportsRevenueVsTarget(),
          api.stats.reportsTradeDistribution(),
          api.stats.reportsFeeCollectionByTrade(),
        ]);
        if (cancelled) return;
        setSummary(admin);
        setEnrollmentTrend(enroll);
        setRevenueData(revenue);
        setTradeDistributionData(distribution);
        setFeeCollectionData(fees);
      } catch (e: any) {
        if (!cancelled) setError(e?.message || 'Failed to load reports');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const handleGenerateReport = () => {
    toast.success('Report generated successfully!');
  };

  const handleExportReport = (format: string) => {
    toast.success(`Report exported as ${format.toUpperCase()}!`);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600">Generate comprehensive reports on students, fees, and academic performance.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleExportReport('pdf')} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export PDF
          </Button>
          <Button variant="outline" onClick={() => handleExportReport('excel')} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export Excel
          </Button>
        </div>
      </div>

      {/* Report Generator */}
      <Card>
        <CardHeader>
          <CardTitle>Report Generator</CardTitle>
          <CardDescription>Configure and generate custom reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div className="space-y-2">
              <Label htmlFor="reportType">Report Type</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student">Student Enrollment</SelectItem>
                  <SelectItem value="revenue">Fee Collection</SelectItem>
                  <SelectItem value="trade">Trade-wise Analysis</SelectItem>
                  <SelectItem value="attendance">Attendance Report</SelectItem>
                  <SelectItem value="performance">Performance Report</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="academicYear">Academic Year</Label>
              <Select value={academicYear} onValueChange={setAcademicYear}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024-25">2024-25</SelectItem>
                  <SelectItem value="2023-24">2023-24</SelectItem>
                  <SelectItem value="2022-23">2022-23</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fromDate">From Date</Label>
              <Input 
                id="fromDate" 
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="toDate">To Date</Label>
              <Input 
                id="toDate" 
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
              />
            </div>
          </div>

          <Button onClick={handleGenerateReport} className="w-full">
            <FileText className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Students</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{summary ? summary.totalStudents : '—'}</div>
            <p className="text-xs text-gray-600 mt-1">Current total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">
              {feeCollectionData.length
                ? `₹${(feeCollectionData.reduce((s, d) => s + d.collected, 0) / 100000).toFixed(1)}L`
                : '—'}
            </div>
            <p className="text-xs text-gray-600 mt-1">Collected YTD</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Active Trades</CardTitle>
            <BarChart3 className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{summary ? summary.activeTrades : '—'}</div>
            <p className="text-xs text-gray-600 mt-1">Operational</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Collection Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">
              {feeCollectionData.length
                ? (() => {
                    const collected = feeCollectionData.reduce((s, d) => s + d.collected, 0);
                    const pending = feeCollectionData.reduce((s, d) => s + d.pending, 0);
                    const rate = (collected / (collected + pending || 1)) * 100;
                    return `${rate.toFixed(1)}%`;
                  })()
                : '—'}
            </div>
            <p className="text-xs text-gray-600 mt-1">YTD</p>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="enrollment" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="enrollment">Enrollment Trends</TabsTrigger>
          <TabsTrigger value="revenue">Revenue Analysis</TabsTrigger>
          <TabsTrigger value="distribution">Trade Distribution</TabsTrigger>
          <TabsTrigger value="collection">Fee Collection</TabsTrigger>
        </TabsList>

        <TabsContent value="enrollment" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Student Enrollment Trend</CardTitle>
              <CardDescription>Monthly enrollment statistics for the current academic year</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={enrollmentTrend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="students" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">New Enrollments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl">248</div>
                <p className="text-xs text-gray-600 mt-1">This semester</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Graduation Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl">96.5%</div>
                <p className="text-xs text-gray-600 mt-1">Last academic year</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Retention Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl">98.2%</div>
                <p className="text-xs text-gray-600 mt-1">Current year</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Revenue vs Target</CardTitle>
              <CardDescription>Monthly revenue collection compared to targets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="revenue" fill="#10b981" name="Actual Revenue" />
                    <Bar dataKey="target" fill="#3b82f6" name="Target Revenue" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Total Collected</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl">₹39.1L</div>
                <p className="text-xs text-green-600 mt-1">94.2% of target</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Pending Collection</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl">₹2.4L</div>
                <p className="text-xs text-orange-600 mt-1">5.8% remaining</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Average Per Student</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl">₹11,680</div>
                <p className="text-xs text-gray-600 mt-1">This year</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="distribution" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Trade-wise Student Distribution</CardTitle>
                <CardDescription>Percentage distribution across trades</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={tradeDistributionData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {tradeDistributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Trade Details</CardTitle>
                <CardDescription>Student count by trade</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tradeDistributionData.map((trade, index) => (
                    <div key={trade.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded" 
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <span className="font-medium">{trade.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{trade.students}</div>
                        <div className="text-xs text-gray-600">{trade.value}% of total</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="collection" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Trade-wise Fee Collection</CardTitle>
              <CardDescription>Collected vs pending fees by trade</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={feeCollectionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="trade" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="collected" fill="#10b981" name="Collected" />
                    <Bar dataKey="pending" fill="#f59e0b" name="Pending" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
                <CardDescription>Distribution of payment modes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Online Transfer</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                      </div>
                      <span className="text-sm font-medium">65%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Cash</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '25%' }}></div>
                      </div>
                      <span className="text-sm font-medium">25%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Cheque</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div className="bg-purple-600 h-2 rounded-full" style={{ width: '10%' }}></div>
                      </div>
                      <span className="text-sm font-medium">10%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Collection Summary</CardTitle>
                <CardDescription>Overall fee collection statistics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-600">Total Fees Levied</span>
                    <span className="font-bold">
                      {feeCollectionData.length
                        ? (() => {
                            const total = feeCollectionData.reduce((s, d) => s + d.collected + d.pending, 0);
                            return `₹${(total / 100000).toFixed(1)}L`;
                          })()
                        : '—'}
                    </span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-600">Total Collected</span>
                    <span className="font-bold text-green-600">
                      {feeCollectionData.length
                        ? `₹${(feeCollectionData.reduce((s, d) => s + d.collected, 0) / 100000).toFixed(1)}L`
                        : '—'}
                    </span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-600">Pending Collection</span>
                    <span className="font-bold text-orange-600">
                      {feeCollectionData.length
                        ? `₹${(feeCollectionData.reduce((s, d) => s + d.pending, 0) / 100000).toFixed(1)}L`
                        : '—'}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="font-medium">Collection Rate</span>
                    <span className="font-bold text-blue-600">
                      {feeCollectionData.length
                        ? (() => {
                            const collected = feeCollectionData.reduce((s, d) => s + d.collected, 0);
                            const pending = feeCollectionData.reduce((s, d) => s + d.pending, 0);
                            const rate = (collected / (collected + pending || 1)) * 100;
                            return `${rate.toFixed(1)}%`;
                          })()
                        : '—'}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Quick Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Reports</CardTitle>
          <CardDescription>Pre-configured reports ready for download</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Button variant="outline" className="h-auto flex flex-col items-start p-4 gap-2">
              <div className="flex items-center gap-2 w-full">
                <Users className="h-5 w-5 text-blue-600" />
                <span className="font-medium">Student List Report</span>
              </div>
              <p className="text-xs text-gray-600 text-left">Complete list of all enrolled students</p>
            </Button>

            <Button variant="outline" className="h-auto flex flex-col items-start p-4 gap-2">
              <div className="flex items-center gap-2 w-full">
                <DollarSign className="h-5 w-5 text-green-600" />
                <span className="font-medium">Fee Defaulters Report</span>
              </div>
              <p className="text-xs text-gray-600 text-left">Students with pending fee payments</p>
            </Button>

            <Button variant="outline" className="h-auto flex flex-col items-start p-4 gap-2">
              <div className="flex items-center gap-2 w-full">
                <Calendar className="h-5 w-5 text-purple-600" />
                <span className="font-medium">Attendance Report</span>
              </div>
              <p className="text-xs text-gray-600 text-left">Monthly attendance statistics</p>
            </Button>

            <Button variant="outline" className="h-auto flex flex-col items-start p-4 gap-2">
              <div className="flex items-center gap-2 w-full">
                <BarChart3 className="h-5 w-5 text-orange-600" />
                <span className="font-medium">Trade-wise Analysis</span>
              </div>
              <p className="text-xs text-gray-600 text-left">Detailed trade performance metrics</p>
            </Button>

            <Button variant="outline" className="h-auto flex flex-col items-start p-4 gap-2">
              <div className="flex items-center gap-2 w-full">
                <FileText className="h-5 w-5 text-red-600" />
                <span className="font-medium">Invoice Summary</span>
              </div>
              <p className="text-xs text-gray-600 text-left">All invoices generated this year</p>
            </Button>

            <Button variant="outline" className="h-auto flex flex-col items-start p-4 gap-2">
              <div className="flex items-center gap-2 w-full">
                <TrendingUp className="h-5 w-5 text-indigo-600" />
                <span className="font-medium">Annual Report</span>
              </div>
              <p className="text-xs text-gray-600 text-left">Comprehensive annual performance report</p>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
