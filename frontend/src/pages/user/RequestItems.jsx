import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

const RequestItems = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Request Items</h1>
        <p className="text-gray-600">Request items that are not currently available</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Item Requests</CardTitle>
          <CardDescription>Submit requests for items you'd like to see</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No requests submitted yet</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default RequestItems;
