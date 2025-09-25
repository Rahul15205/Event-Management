import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

const ShoppingCart = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
        <p className="text-gray-600">Review your items before checkout</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Cart Items</CardTitle>
          <CardDescription>Items you've added to your cart</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Your cart is empty</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ShoppingCart;
