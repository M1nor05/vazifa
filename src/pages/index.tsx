import { lazy } from "react";

export const Login = lazy(() => import('./login/index'));
export const Orders = lazy(() => import('./order/index'));
export const OrdersDetail = lazy(() => import('./orderDetail/index'));
export const Dashboard = lazy(() => import('./dashboard/index'));
