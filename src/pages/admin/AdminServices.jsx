import {Link} from "react-router";
import { useState } from "react";
import { Plus, Pencil, Trash2} from "lucide-react";
import AdminPageHeader from "../../components/Admin/common/AdminPageHeader.jsx";
import useServices from "../../hooks/useServices.jsx";
import useDeviceTypes from "../../hooks/useDeviceTypes.jsx";
import useRequests from "../../hooks/useRequests.jsx";
import { servicesApi } from "../../api/services.js";
import Alert from "../../components/ui/Alert.jsx";
import Loading from "../../components/ui/Loading.jsx";
import { formatPrice } from "../../utils/format.js";
import { findById } from "../../utils/lookup.js";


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
            await servicesApi.remove(service.id)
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

            {loading && <Loading />}
            {error && <Alert>Не удалось загрузить услуги. {error}</Alert>}
            {actionError && <Alert className="mb-4">{actionError}</Alert>}

            {!loading && !error && (
                <div className="overflow-x-auto rounded-2xl border border-gray-300 bg-white shadow-sm">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-stone-50 text-xs uppercase text-gray-500">
                            <tr>
                                <th className="px-4 py-3 font-medium">Услуга</th>
                                <th className="hidden px-4 py-3 font-medium sm:table-cell">Вид техники</th>
                                <th className="px-4 py-3 text-right font-medium">Цена</th>
                                <th className="px-4 py-3"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {services.map((s) => {
                                const type = findById(deviceTypes, s.deviceType);
                                return (
                                    <tr key={s.id} className="border-t border-gray-100 transition-colors hover:bg-stone-50">
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                {s.image
                                                ? <img src={s.image} alt="" className="hidden h-10 w-10 shrink-0 rounded-lg object-cover sm:block" />
                                                : <div className="hidden h-10 w-10 shrink-0 rounded-lg bg-stone-100 sm:block" />}
                                            <span className="font-medium text-gray-900">{s.name}</span>
                                            </div>
                                        </td>
                                        <td className="hidden px-4 py-3 text-gray-700 sm:table-cell">{type ? type.name : "-"}</td>
                                        <td className="whitespace-nowrap px-4 py-3 text-right text-gray-900">{formatPrice(s.price)}</td>
                                        <td className="px-4 py-3 ">
                                            <div className="flex justify-end gap-1.5 sm:gap-2">
                                            <Link to={`/admin/services/${s.id}/edit`} aria-label={`Изменить «${s.name}»`}
                                            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-2.5 py-2 text-xs text-gray-700 transition-colors hover:border-emerald-700 sm:px-3 sm:py-1.5 hover:text-emerald-900">
                                                <Pencil className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Изменить</span>
                                            </Link>
                                            <button type="button"
                                            onClick={() => handleDelete(s)}
                                            disabled={deletingId === s.id}
                                            aria-label={`Удалить «${s.name}»`}
                                            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-2.5 py-2 text-xs text-red-600 sm:px-3 sm:py-1.5 transition-colors hover:border-red-500 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50">
                                                <Trash2 className="h-3.5 w-3.5" /> <span className="hidden sm:inline">{deletingId === s.id ? "Удаление..." : "Удалить"}</span>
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