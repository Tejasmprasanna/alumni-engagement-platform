import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

// Layouts
import AdminLayout from "./layouts/AdminLayout";
import StudentLayout from "./layouts/StudentLayout";
import AlumniLayout from "./layouts/AlumniLayout";

// Pages (Common)
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

// Admin Pages
import AdminUsersPage from "./pages/admin/AdminUsersPage";
import AdminApprovalsPage from "./pages/admin/AdminApprovalsPage";

export default function App() {
    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
                <Route path="/admin/*" element={
                    <AdminLayout>
                        <Routes>
                            <Route path="dashboard" element={<Dashboard />} />
                            <Route path="users" element={<AdminUsersPage />} />
                            <Route path="approvals" element={<AdminApprovalsPage />} />
                            <Route path="*" element={<Navigate to="dashboard" replace />} />
                        </Routes>
                    </AdminLayout>
                } />
            </Route>

            {/* Student Routes */}
            <Route element={<ProtectedRoute allowedRoles={["student"]} />}>
                <Route path="/student/*" element={
                    <StudentLayout>
                        <Routes>
                            <Route path="dashboard" element={<Dashboard />} />
                            <Route path="*" element={<Navigate to="dashboard" replace />} />
                        </Routes>
                    </StudentLayout>
                } />
            </Route>

            {/* Alumni Routes */}
            <Route element={<ProtectedRoute allowedRoles={["alumni"]} />}>
                <Route path="/alumni/*" element={
                    <AlumniLayout>
                        <Routes>
                            <Route path="dashboard" element={<Dashboard />} />
                            <Route path="*" element={<Navigate to="dashboard" replace />} />
                        </Routes>
                    </AlumniLayout>
                } />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
}
