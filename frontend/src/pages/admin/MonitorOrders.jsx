import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

const MonitorOrders = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Monitor Orders</h1>
        <p className="text-gray-600">Track all orders across the system</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Order Monitoring</CardTitle>
          <CardDescription>View and track all orders in the system</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Order monitoring interface coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default MonitorOrders;
