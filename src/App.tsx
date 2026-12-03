import MainLayout from "./layouts/MainLayout.jsx";
import HomePage from "./pages/HomePage";
import {Routes,Route} from "react-router";
import ServicesPage from "./pages/ServicesPage.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import StubPage from "./pages/StubPage.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";
import AdminDeviceTypes from "./pages/admin/AdminDeviceTypes.jsx";
import AdminRequests from "./pages/admin/AdminRequests.jsx";
import AdminServiceCreate from "./pages/admin/AdminServiceCreate";
import AdminServiceEdit from "./pages/admin/AdminServiceEdit.jsx";
import AdminServices from "./pages/admin/AdminServices.jsx";


function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/request" element={<StubPage title="Заявка на ремонт" stage={3} />} />
        <Route path="/status" element={<StubPage title="Статус ремонта" stage={4} />} />
        <Route path="/login" element={<StubPage title="Вход для администратора" stage={5} />} />
        {/* Любой неизвестный адрес → страница 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
         <Route path="requests" element={<AdminRequests />} />
         <Route path="services" element={<AdminServices />} />
         <Route path="services/new" element={<AdminServiceCreate />} />
         <Route path="services/:id/edit" element={<AdminServiceEdit />} />
         <Route path="devices" element={<AdminDeviceTypes />} />
         <Route path="*" element={<NotFoundPage />} />
      </Route>
      </Routes>
  );
}

export default App;
