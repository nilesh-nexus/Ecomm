'use client';

import React, { use, useState, useEffect } from 'react';
import axios from 'axios';

export default function OrderConfirmation({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = use(params);
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const result = await axios.get(`http://localhost:5000/order-confirmation/${orderId}`);
        setOrder(result.data.order);
      } catch (error) {
        console.error('Error fetching order:', error);
      }
    };
    fetchOrder();
  }, [orderId]);

  if (!order) {
    return <div className="p-6 text-lg">Loading your order details...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow rounded-2xl">
      <h1 className="text-2xl font-bold text-green-600 mb-6">🎉 Order Confirmed!</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">📦 Order Info</h2>
            <p><span className="font-semibold">Order ID:</span> {order.id}</p>
            <p><span className="font-semibold">Status:</span> {order.status}</p>
            <p><span className="font-semibold">Total:</span> ₹{order.total}</p>
            <p><span className="font-semibold">Placed On:</span> {new Date(order.created_at).toLocaleString()}</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">🚚 Shipping</h2>
            <p>{order.shipping.recipient_name}</p>
            <p>{order.shipping.address_line1}, {order.shipping.address_line2}</p>
            <p>{order.shipping.city}, {order.shipping.state} - {order.shipping.postal_code}</p>
            <p>{order.shipping.country}</p>
            <p><span className="font-semibold">Phone:</span> {order.shipping.phone}</p>
            <p><span className="font-semibold">Email:</span> {order.shipping.email}</p>
            <p><span className="font-semibold">Method:</span> {order.shipping.shipping_method}</p>
            <p><span className="font-semibold">Status:</span> {order.shipping.shipping_status}</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">💳 Payment</h2>
            <p><span className="font-semibold">Method:</span> {order.payment.payment_method}</p>
            <p><span className="font-semibold">Status:</span> {order.payment.payment_status}</p>
            <p><span className="font-semibold">Transaction ID:</span> {order.payment.transaction_id}</p>
            <p><span className="font-semibold">Receipt:</span> {order.payment.payment_receipt}</p>
            <p><span className="font-semibold">Paid At:</span> {new Date(order.payment.paid_at).toLocaleString()}</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">🛒 Items</h2>
          <ul className="space-y-3">
            {order.items.map((item: any) => (
              <li key={item.item_id} className="p-4 border rounded-lg shadow-sm">
                <p><span className="font-semibold">Product ID:</span> {item.product_id}</p>
                <p><span className="font-semibold">Quantity:</span> {item.quantity}</p>
                <p><span className="font-semibold">Price:</span> ₹{item.unit_price}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
