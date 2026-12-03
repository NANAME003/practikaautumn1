import {Link} from "react-router";
import { Plus, Pencil} from "lucide-react";
import AdminPageHeader from "../components/Admin/AdminPageHeader.jsx";
import useServices from "../hooks/useServices.jsx";
import useDeviceTypes from "../hooks/useDeviceTypes.jsx";

function AdminServices() {
    const {services, loading,error} = useServices();
    const {deviceTypes} = useDeviceTypes();

    return (
        <section>
            <AdminPageHeader label="Каталог" title="Услуги">
                <Link to="/admin/services/new"
                className="flex items-center gap-2 rounded-lg bg-emerald-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-800">
                    <Plus className="h-4 w-4" /> Добавить услугу
                </Link>
            </AdminPageHeader>

            {loading && <p className="text-gray-500">Загрузка...</p>}
            {error && <p className="text-red-600">Не удалось загрузить услуги.Запущен ли сервер?</p>}

            {!loading && !error && (
                <div className="overflow-x-auto rounded-2xl border border-gray-300 bg-white shadow-sm">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-stone-50 text-xs uppercase text-gray-500">
                            <tr>
                                <th className="px-4 py-3 font-medium">Услуга</th>
                                <th className="px-4 py-3 font-medium">Вид техники</th>
                                <th className="px-4 py-3 text-right font-medium">Цена</th>
                                <th className="px-4 py-3"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {services.map((s) => {
                                const type = deviceTypes.find((t) => t.id === s.deviceType);
                                return (
                                    <tr key={s.id} className="border-t border-gray-100 transition-colors hover:bg-stone-50">
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                {s.image
                                                ? <img src={s.image} alt="" className="h-10 w-10 shrink-0 rounded-lg object-cover" />
                                                : <div className="h-10 w-10 shrink-0 rounded-lg bg-stone-100" />}
                                            <span className="font-medium text-gray-900">{s.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-gray-700">{type ? type.name : "-"}</td>
                                        <td className="px-4 py-3 text-right text-gray-900">{s.price.toLocaleString("ru-RU")} ₽</td>
                                        <td className="px-4 py-3 text-right">
                                            <Link to={`/admin/services/${s.id}/edit`}
                                            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-1.5 text-xs text-gray-700 transition-colors hover:border-emerald-700 hover:text-emerald-900">
                                                <Pencil className="h-3.5 w-3.5" /> Изменить
                                            </Link>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}

export default AdminServices;