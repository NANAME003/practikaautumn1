import { useState } from "react";
import { Plus } from "lucide-react";
import AdminPageHeader from "../../components/Admin/common/AdminPageHeader";
import DeviceTypesTable from "../../components/Admin/deviceTypes/DeviceTypesTable";
import DeviceTypeForm from "../../components/Admin/deviceTypes/DeviceTypeForm";
import Alert from "../../components/ui/Alert.jsx";
import Loading from "../../components/ui/Loading.jsx";
import useDeviceTypes from "../../hooks/useDeviceTypes.jsx";
import useServices from "../../hooks/useServices.jsx";
import useRequests from "../../hooks/useRequests.jsx";
import { deviceTypesApi } from "../../api/deviceTypes";

function AdminDeviceTypes() {
    // Загрузка — через общий хук; items и setItems — те же данные под старыми именами
    const { deviceTypes: items, setDeviceTypes: setItems, loading, error: loadError } = useDeviceTypes();
    // Услуги и заявки нужны, чтобы не удалить вид техники, на который они ссылаются
    const { services } = useServices();
    const { requests } = useRequests();
    const [editing, setEditing] = useState(null);
    // Ошибки удаления и сохранения
    const [error, setError] = useState("");

    function handleAdd() {
        setEditing({ id: "",name:"", text:""});
    }

    function handleEdit(item) {
        setEditing(item);
    }

    async function handleDelete(item) {
        setError("");
        // Ссылочная целостность: нельзя удалить вид, на который ссылаются услуги или заявки
        const usedServices = services.filter((s) => s.deviceType === item.id).length;
        const usedRequests = requests.filter((r) => r.deviceType === item.id).length;
        if (usedServices > 0 || usedRequests > 0) {
            setError(`Нельзя удалить «${item.name}»: к нему привязаны услуги (${usedServices}) и заявки (${usedRequests}).`);
            return;
        }
        if (!window.confirm(`Удалить «${item.name}»?`)) return;
        try {
            await deviceTypesApi.remove(item.id);
            setItems(items.filter((i) => i.id !== item.id));
        } catch (err) {
            setError("Не удалось удалить запись. " + err.message);
        }
    }

    async function handleSave(data) {
        const isNew = editing.id === "";
        // Не даём добавить второй вид с таким же названием (без учёта регистра)
        const duplicate = items.some(
            (i) => i.id !== editing.id && i.name.toLowerCase() === data.name.toLowerCase()
        );
        if (duplicate) {
            setError(`Вид техники «${data.name}» уже есть`);
            return;
        }
        setError("");
        try {
            const saved = isNew
            ? await deviceTypesApi.create(data)
            : await deviceTypesApi.update(editing.id, data); 
            setItems(isNew 
                ? [...items, saved]
                : items.map((i) => (i.id === saved.id ? saved : i )));
            setEditing(null);
        } catch (err) {
            setError("Не удалось сохранить запись. " + err.message);
        }
    }

    return(
        <section>
            <AdminPageHeader label="Справочник" title="Виды техники">
                <button type="button" onClick={handleAdd} className="flex items-center gap-2 rounded-lg bg-emerald-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-800">
                    <Plus className="h-4 w-4" /> Добавить вид
                </button>
            </AdminPageHeader>

            {editing && (
                <DeviceTypeForm 
                key={editing.id || "new"}
                initial={editing}
                onSave={handleSave}
                onCancel={() => setEditing(null)} />
            )}
            {loading && <Loading className="mb-4" />}
            {loadError && <Alert className="mb-4">Не удалось загрузить виды техники. {loadError}</Alert>}
            {error && <Alert className="mb-4">{error}</Alert>}
            <p className=" mb-4 text-sm text-gray-500"> Всего: {items.length}</p>
            <DeviceTypesTable items={items}  onEdit={handleEdit} onDelete={handleDelete} />
        </section>
    );
}

export default AdminDeviceTypes;