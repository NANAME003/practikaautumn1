import { NavLink, Outlet } from "react-router";
import adminMenu from "../data/adminMenu.js";
import AdminHeader from "../components/Admin/layout/AdminHeader.jsx";
import AdminSidebar from "../components/Admin/layout/AdminSidebar.jsx";

function AdminLayout() {
    return(
        <div className="flex min-h-screen flex-col bg-white text-gray-900">
            <AdminHeader />
            {/* Меню для телефона: вкладки под шапкой, на широком экране скрыто */}
            <nav className="flex gap-1 overflow-x-auto border-b border-gray-200 px-4 py-2 md:hidden">
                {adminMenu.map((item) => (
                    <NavLink key={item.path} to={item.path} end={item.path === "/admin"}
                        className={({ isActive }) => `whitespace-nowrap rounded-lg px-3 py-1.5 text-sm ${
                            isActive ? "bg-stone-100 font-medium text-gray-900" : "text-gray-500"}`}>
                        {item.label}
                    </NavLink>
                ))}
            </nav>
            <div className="flex flex-1">
                <AdminSidebar />
                <main className="min-w-0 flex-1 bg-stone-100 p-4 md:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;