import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

const VendorOrders = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
        <p className="text-gray-600">Manage orders for your products</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Order Management</CardTitle>
          <CardDescription>View and update order status</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No orders received yet</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorOrders;
