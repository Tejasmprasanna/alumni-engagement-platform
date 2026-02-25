import { Routes, Route, Navigate } from "react-router-dom";
import AdminUsersPage from "../pages/admin/AdminUsersPage";
import AdminApprovalsPage from "../pages/admin/AdminApprovalsPage";
import AdminRolesPage from "../pages/admin/AdminRolesPage";
import AdminReportsPage from "../pages/admin/AdminReportsPage";
import AdminSettingsPage from "../pages/admin/AdminSettingsPage";
import Portal from "../pages/Portal";

export default function AdminRoutes() {
    return (
        <Routes>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Portal />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="approvals" element={<AdminApprovalsPage />} />
            <Route path="roles" element={<AdminRolesPage />} />
            <Route path="reports" element={<AdminReportsPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
        </Routes>
    );
}
