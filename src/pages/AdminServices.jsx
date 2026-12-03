import {Link} from "react-router";
import { useState } from "react";
import { Plus, Pencil, Trash2} from "lucide-react";
import AdminPageHeader from "../components/Admin/AdminPageHeader.jsx";
import useServices from "../hooks/useServices.jsx";
import useDeviceTypes from "../hooks/useDeviceTypes.jsx";
import useRequests from "../hooks/useRequests.jsx";

const API_URL = "http://localhost:3001/services";

function AdminServices() {
    const {services, setServices, loading ,error} = useServices();
    const {deviceTypes} = useDeviceTypes();
    const {requests} = useRequests();
    const [deletingId, setDeletingId] = useState(null);
    const [actionError, setActionError] = useState("");

    async function handleDelete(service) {
        setActionError("");

        const used = requests.filter((r)=> r.serviceId === service.id).length;
        if (used > 0) {
            setActionError(`Нельзя удалить «${service.name}»: на эту услугу есть заявки (${used}).`);
            return;
        }
        if (!window.confirm(`Удалить услугу «${service.name}»?`)) return;

        setDeletingId(service.id);
        try{
            const res = await fetch(`${API_URL}/${service.id}`,{method: "DELETE"});
            if (!res.ok) throw new Error("Ошибка сервера: " + res.status);
            setServices(services.filter((s) => s.id !== service.id));
        } catch (err) {
            setActionError("Не удалось удалить услугу. " + err.message);
        } finally {
            setDeletingId(null);
        }
    }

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

            {actionError && (
                <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {actionError}
                </p>
            )}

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
                                        <td className="px-4 py-3 ">
                                            <div className="flex justify-end gap-2">
                                            <Link to={`/admin/services/${s.id}/edit`}
                                            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-1.5 text-xs text-gray-700 transition-colors hover:border-emerald-700 hover:text-emerald-900">
                                                <Pencil className="h-3.5 w-3.5" /> Изменить
                                            </Link>
                                            <button type="button"
                                            onClick={() => handleDelete(s)}
                                            disabled={deletingId === s.id}
                                            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-1.5 text-xs text-red-600 transition-colors hover:border-red-500 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50">
                                                <Trash2 className="h-3.5 w-3.5" /> {deletingId === s.id ? "Удаление..." : "Удалить"}
                                            </button>
                                            </div>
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