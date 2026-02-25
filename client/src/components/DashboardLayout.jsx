import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

export default function DashboardLayout() {
    return (
        <div className="flex min-h-screen bg-[#020617]">
            <Sidebar />
            <div className="flex-1 flex flex-col relative">
                <Navbar />
                <main className="flex-1 p-6 md:p-10 pt-[100px] overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
