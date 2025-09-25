import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

const ManageRequests = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Manage Requests</h1>
        <p className="text-gray-600">Review and manage item requests from users</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Request Management</CardTitle>
          <CardDescription>Review and update item requests</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Request management interface coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ManageRequests;
