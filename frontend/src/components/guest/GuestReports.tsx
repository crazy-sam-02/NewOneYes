import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { BarChart3, Download, Eye } from 'lucide-react';

export function GuestReports() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl text-gray-900">Reports & Analytics</h1>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <Eye className="h-3 w-3 mr-1" />
              View Only
            </Badge>
          </div>
          <p className="text-gray-600">View and export system reports with read-only access.</p>
        </div>
        <Button className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Export Available Reports
        </Button>
      </div>

      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Eye className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium text-blue-900">Guest Access - Reports</h3>
              <p className="text-sm text-blue-700">
                You can view and export existing reports but cannot generate new ones.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Available Reports
            <Badge variant="secondary" className="text-xs">Read Only</Badge>
          </CardTitle>
          <CardDescription>Pre-generated reports available for viewing and export</CardDescription>
        </CardHeader>
        <CardContent className="py-12 text-center">
          <div className="text-gray-400">
            <BarChart3 className="h-12 w-12 mx-auto mb-4" />
            <p>Report viewing functionality will be available here.</p>
            <p className="text-sm mt-2">Guest users can access read-only reports and export data.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}