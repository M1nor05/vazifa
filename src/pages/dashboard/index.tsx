import React, { useEffect, useMemo, useState } from "react";
import { getOrders } from "../../service/orders";
import type { Order, OrderStatus } from "../../type/order";
import { useNavigate } from "react-router-dom";
import Card from "../../components/card";
import Table, { TableBody, TableCell, TableHead, TableRow } from "../../components/table";



const Dashboard: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    getOrders()
      .then(setOrders)
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo(() => {
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, o) => sum + o.summary.grandTotal, 0);
    const pending = orders.filter((o) => o.status === "PENDING").length;
    const delivered = orders.filter((o) => o.status === "DELIVERED").length;

    return { totalOrders, totalRevenue, pending, delivered };
  }, [orders]);

  const latestOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const statusClass = (status: OrderStatus) => {
    switch (status) {
      case "DELIVERED":
        return "bg-green-100 text-green-800";
      case "PROCESSING":
        return "bg-yellow-100 text-yellow-800";
      case "SHIPPED":
        return "bg-blue-100 text-blue-800";
      case "PENDING":
        return "bg-gray-100 text-gray-800";
      case "CANCELLED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (loading)
    return <p className="text-center mt-10 text-gray-500">Loading dashboard...</p>;

  return (
    <div className="p-2 space-y-6 text-slate-900 ">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <button
          onClick={() => navigate("/app/orders")}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
        >
          View All Orders
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card title="Total Orders" value={stats.totalOrders} />
        <Card title="Total Revenue" value={`$${stats.totalRevenue.toLocaleString()}`} />
        <Card title="Pending Orders" value={stats.pending} />
        <Card title="Delivered Orders" value={stats.delivered} />
      </div>

   
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="font-semibold text-gray-800">Latest Orders</h2>
        </div>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order #</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell align="right">Total</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {latestOrders.length === 0 ? (
              <TableRow>
                <TableCell align="center" >
                  No orders found
                </TableCell>
              </TableRow>
            ) : (
              latestOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>{order.orderNumber}</TableCell>
                  <TableCell>{order.customer.name}</TableCell>
                  <TableCell align="right">${order.summary.grandTotal}</TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${statusClass(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <button
                      onClick={() => navigate(`/app/orders/${order.id}`)}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      Details
                    </button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Dashboard;
