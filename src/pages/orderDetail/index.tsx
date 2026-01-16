// pages/orders/OrdersDetail.tsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Order, OrderStatus } from "../../type/order";
import { getOrderById, updateOrderStatus } from "../../service/orders";

import Card from "../../components/customCard";
import Select from "../../components/select";
import Table, { TableBody, TableCell, TableHead, TableRow } from "../../components/table";

const statusOptions: { label: string; value: OrderStatus }[] = [
  { label: "Pending", value: "PENDING" },
  { label: "Processing", value: "PROCESSING" },
  { label: "Shipped", value: "SHIPPED" },
  { label: "Delivered", value: "DELIVERED" },
  { label: "Cancelled", value: "CANCELLED" },
];

const OrdersDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getOrderById(id)
      .then(setOrder)
      .finally(() => setLoading(false));
  }, [id]);

  const handleStatusChange = async (newStatus: OrderStatus) => {
    if (!order) return;
    setUpdating(true);
    try {
      const updated = await updateOrderStatus(order.id, newStatus);
      setOrder(updated);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <p className="text-center mt-10 text-slate-900">Loading order...</p>;
  if (!order) return <p className="text-center mt-10 text-slate-900">Order not found</p>;

  return (
    <div className="p-2 max-w-5xl mx-auto text-slate-900 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">Order {order.orderNumber}</h1>
        <button
          onClick={() => navigate("/app/orders")}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Back
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card title="Status">
          <Select<OrderStatus>
            options={statusOptions}
            value={order.status}
            onChange={handleStatusChange}
            disabled={updating}
          />
          {updating && <p className="text-xs text-gray-400 mt-1">Updating...</p>}
        </Card>

        <Card title="Payment" subtitle={`${order.payment.method} / ${order.payment.status}`} />
        <Card title="Created At" subtitle={new Date(order.createdAt).toLocaleString()} />
        <Card title="Total" subtitle={`$${order.summary.grandTotal.toLocaleString()}`} />
      </div>

      <Card title="Customer" className="mb-6">
        <p>{order.customer.name}</p>
        <p className="text-gray-500">{order.customer.email}</p>
      </Card>

      <Card title="Items" className="mb-6">
           <Table>
          <TableHead>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="right">Qty</TableCell>
              <TableCell align="right">Total</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {order.items.map((item) => (
              <TableRow key={item.productId}>
                <TableCell>{item.name}</TableCell>
                <TableCell align="right">${item.price}</TableCell>
                <TableCell align="right">{item.quantity}</TableCell>
                <TableCell align="right">${item.total}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <Card title="Order Summary">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${order.summary.subTotal}</span>
          </div>
          <div className="flex justify-between">
            <span>Discount</span>
            <span>-${order.summary.discount}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax</span>
            <span>${order.summary.tax}</span>
          </div>
          <hr />
          <div className="flex justify-between font-bold">
            <span>Grand Total</span>
            <span>${order.summary.grandTotal}</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default OrdersDetail;
