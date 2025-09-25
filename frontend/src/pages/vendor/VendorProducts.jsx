import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

const VendorProducts = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Products</h1>
        <p className="text-gray-600">Manage your product catalog</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Product Catalog</CardTitle>
          <CardDescription>All products you're selling</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No products added yet</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorProducts;
