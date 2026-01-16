import { Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Login } from "../../pages";

export default function AuthRouter() {
    return (
        <Suspense fallback={<div className="p-10">Loading...</div>}>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
    )
}