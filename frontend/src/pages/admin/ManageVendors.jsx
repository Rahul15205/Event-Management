import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

const ManageVendors = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Manage Vendors</h1>
        <p className="text-gray-600">Approve and manage vendor accounts</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Vendor Management</CardTitle>
          <CardDescription>Approve, block, or manage vendor accounts</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Vendor management interface coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ManageVendors;
