import React, { useEffect, useState } from "react";
import { deleteOrder, getOrders } from "../../service/orders";
import type { Order, OrderStatus, PaymentStatus } from "../../type/order";
import { useNavigate } from "react-router-dom";

import Table, { TableHead, TableBody, TableRow, TableCell } from "../../components/table";
import Select from "../../components/select";
import Button from "../../components/button";

const ORDERS_PER_PAGE = 10;

const Orders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "ALL">("ALL");
  const [paymentFilter, setPaymentFilter] = useState<PaymentStatus | "ALL">("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    getOrders()
      .then((data) => {
        setOrders(data);
        setFilteredOrders(data);
      })
      .finally(() => setLoading(false));
  }, []);


  useEffect(() => {
    let temp = [...orders];

    if (statusFilter !== "ALL") temp = temp.filter((o) => o.status === statusFilter);
    if (paymentFilter !== "ALL") temp = temp.filter((o) => o.payment.status === paymentFilter);

    setFilteredOrders(temp);
    setCurrentPage(1);
  }, [statusFilter, paymentFilter, orders]);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this order?")) return;
    await deleteOrder(id);
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  const indexOfLastOrder = currentPage * ORDERS_PER_PAGE;
  const indexOfFirstOrder = indexOfLastOrder - ORDERS_PER_PAGE;
  const currentOrders = filteredOrders.slice(indexOfFirstOrder, indexOfLastOrder);
  const totalPages = Math.ceil(filteredOrders.length / ORDERS_PER_PAGE);

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  if (loading) return <p className="text-center mt-10 text-gray-500">Loading orders...</p>;
  if (orders.length === 0) return <p className="text-center mt-10 text-gray-500">No orders found.</p>;

  return (
    <div className="p-2 text-slate-900">
    
      <div className="flex flex-wrap gap-4 mb-4">
        <Select
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { value: "ALL", label: "All Status" },
            { value: "PENDING", label: "Pending" },
            { value: "PROCESSING", label: "Processing" },
            { value: "SHIPPED", label: "Shipped" },
            { value: "DELIVERED", label: "Delivered" },
            { value: "CANCELLED", label: "Cancelled" },
          ]}
        />
        <Select
          value={paymentFilter}
          onChange={setPaymentFilter}
          options={[
            { value: "ALL", label: "All Payment" },
            { value: "PAID", label: "Paid" },
            { value: "UNPAID", label: "Unpaid" },
            { value: "REFUNDED", label: "Refunded" },
          ]}
        />
      </div>

      
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Order #</TableCell>
            <TableCell>Customer</TableCell>
            <TableCell>Items</TableCell>
            <TableCell>Total ($)</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Payment</TableCell>
            <TableCell>Created At</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {currentOrders.map((order) => (
            <TableRow key={order.id}>
              <TableCell>{order.orderNumber}</TableCell>
              <TableCell>{order.customer.name}</TableCell>
              <TableCell>{order.items.length}</TableCell>
              <TableCell>{order.summary.grandTotal.toLocaleString()}</TableCell>
              <TableCell>
                <span
                  className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    order.status === "DELIVERED"
                      ? "bg-green-100 text-green-800"
                      : order.status === "PROCESSING"
                      ? "bg-yellow-100 text-yellow-800"
                      : order.status === "PENDING"
                      ? "bg-gray-100 text-gray-800"
                      : order.status === "SHIPPED"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {order.status}
                </span>
              </TableCell>
              <TableCell>{order.payment.method} / {order.payment.status}</TableCell>
              <TableCell>{new Date(order.createdAt).toLocaleDateString()}</TableCell>
              <TableCell className="space-x-2">
                <Button onClick={() => navigate(`/app/orders/${order.id}`)}>Details</Button>
                <Button variant="danger" onClick={() => handleDelete(order.id)}>Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

     
      <div className="flex justify-center mt-4 space-x-2 text-slate-800">
        <Button disabled={currentPage === 1} onClick={() => goToPage(currentPage - 1)} variant="secondary">
          Prev
        </Button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <Button key={page} onClick={() => goToPage(page)} variant={currentPage === page ? "primary" : "secondary"}>
            {page}
          </Button>
        ))}
        <Button disabled={currentPage === totalPages} onClick={() => goToPage(currentPage + 1)} variant="secondary">
          Next
        </Button>
      </div>
    </div>
  );
};

export default Orders;
