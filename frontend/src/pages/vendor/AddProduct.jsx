import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

const AddProduct = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Add Product</h1>
        <p className="text-gray-600">Add a new product to your catalog</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Product Information</CardTitle>
          <CardDescription>Enter details for your new product</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Product form coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddProduct;
