'use client';
import axios from "axios";
import { useEffect, useState } from "react";

const Order = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const getUserOrders = async () => {
      try {
        const result = await axios.get(`http://localhost:5000/orders`, {
          withCredentials: true,
        });

        if (result.data && Array.isArray(result.data)) {
          setOrders(result.data);
        } else if (result.data.order && Array.isArray(result.data.order)) {
          setOrders(result.data.order);
        } else {
          console.log("No orders found");
        }
      } catch (error) {
        console.log("ERROR IN FETCHING ORDERS:", error);
      }
    };
    getUserOrders();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="grid gap-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="border rounded-xl shadow-md p-4 bg-white"
            >
              {/* Order Info */}
              <div className="mb-3">
                <h2 className="text-lg font-semibold">
                  Order ID: {order.id.slice(0, 8)}...
                </h2>
                <p>Status: <span className="font-medium">{order.status}</span></p>
                <p>Total: ₹{order.total}</p>
                <p>Placed on: {new Date(order.created_at).toLocaleString()}</p>
              </div>

              {/* Shipping Info */}
              <div className="mb-3 text-sm text-gray-700">
                <p>
                  <span className="font-semibold">Ship to:</span>{" "}
                  {order.shipping.recipient_name}, {order.shipping.address_line1},{" "}
                  {order.shipping.city}, {order.shipping.state} -{" "}
                  {order.shipping.postal_code}
                </p>
                <p>Email: {order.shipping.email}</p>
                <p>Phone: {order.shipping.phone}</p>
              </div>

              {/* Items */}
              <div>
                <h3 className="font-medium mb-2">Items:</h3>
                <ul className="list-disc list-inside text-sm">
                  {order.items.map((item) => (
                    <li key={item.item_id}>
                      Product ID: {item.product_id} — Qty: {item.quantity} — Price: ₹{item.unit_price}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Payment */}
              <div className="mt-3 text-sm text-gray-600">
                <p>Payment Method: {order.payment.payment_method}</p>
                <p>Transaction ID: {order.payment.transaction_id}</p>
                <p>
                  Paid At: {new Date(order.payment.paid_at).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Order;
