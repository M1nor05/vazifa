import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import AppLayout from "../../layout";
import { Dashboard, Orders, OrdersDetail } from "../../pages";

export default function AppRouter() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Routes>
                <Route path="/app" element={<AppLayout />}>
                    <Route index element={<Dashboard/>} />
                    <Route path="dashboard" element={<Dashboard/>} />
                    <Route path="orders" element={<Orders />} />
                    <Route path="orders/:id" element={<OrdersDetail/>} />
                </Route>
         </Routes>
        </Suspense>
    )
}