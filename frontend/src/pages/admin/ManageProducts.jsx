import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

const ManageProducts = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Manage Products</h1>
        <p className="text-gray-600">Review and manage all products in the system</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Product Management</CardTitle>
          <CardDescription>Approve, remove, or manage products</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Product management interface coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ManageProducts;
