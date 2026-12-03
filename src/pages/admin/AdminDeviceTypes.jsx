import { useState } from "react";
import { Plus } from "lucide-react";
import AdminPageHeader from "../../components/Admin/common/AdminPageHeader";
import DeviceTypesTable from "../../components/Admin/deviceTypes/DeviceTypesTable";
import DeviceTypeForm from "../../components/Admin/deviceTypes/DeviceTypeForm";
import Alert from "../../components/ui/Alert.jsx";
import Loading from "../../components/ui/Loading.jsx";
import useDeviceTypes from "../../hooks/useDeviceTypes.jsx";
import { deviceTypesApi } from "../../api/deviceTypes";

function AdminDeviceTypes() {
    // Загрузка — через общий хук; items и setItems — те же данные под старыми именами
    const { deviceTypes: items, setDeviceTypes: setItems, loading, error: loadError } = useDeviceTypes();
    const [editing, setEditing] = useState(null);
    // Ошибки удаления и сохранения
    const [error, setError] = useState("");

    function handleAdd() {
        setEditing({ id: "",name:"", text:""});
    }

    function handleEdit(item) {
        setEditing(item);
    }

    async function handleDelete(item){
        if (!window.confirm(`Удалить «${item.name}»?`)) return;
        try {
        await deviceTypesApi.remove(item.id);
        setItems(items.filter((i) => i.id !== item.id));
        } catch {
            setError("Не удалось удалить запись");
        }
    }

    async function handleSave(data) {
        const isNew = editing.id === "";
        try {
            const saved = isNew
            ? await deviceTypesApi.create(data)
            : await deviceTypesApi.update(editing.id, data); 
            setItems(isNew 
                ? [...items, saved]
                : items.map((i) => (i.id === saved.id ? saved : i )));
            setEditing(null);
        } catch {
            setError("Не удалось сохранить запись");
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