import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Settings, Plus } from 'lucide-react';

export function UserModule() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl text-gray-900">User Management</h1>
          <p className="text-gray-600">Manage system users, roles, and access permissions.</p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add User
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            User Access Control
          </CardTitle>
          <CardDescription>This module is under development. Coming soon!</CardDescription>
        </CardHeader>
        <CardContent className="py-12 text-center">
          <div className="text-gray-400">
            <Settings className="h-12 w-12 mx-auto mb-4" />
            <p>User management and access control functionality will be available here.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}