import {useEffect, useState} from "react";
import {Link, useNavigate, useParams} from "react-router";
import AdminPageHeader from "../components/Admin/AdminPageHeader.jsx";
import ServiceForm from "../components/Admin/ServiceForm.jsx";
import useDeviceTypes from "../hooks/useDeviceTypes.jsx";

const API_URL = "http://localhost:3001/services";

function AdminServicesEdit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const {deviceTypes } = useDeviceTypes();
    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(true);
    const [loadError,setLoadError] = useState("");
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState("");

    useEffect(() => {
        fetch(`${API_URL}/${id}`)
        .then((res) => {
            if (res.status === 404) throw new Error("Услуга не найдена");
            if (!res.ok) throw new Error("Ошибка сервера: " + res.status);
            return res.json();
        })
        .then((data) => setService(data))
        .catch((err) => setLoadError(err.message))
        .finally(() => setLoading(false));
    }, [id]);

    async function handleSubmit(data) {
        setSaving(true);
        setSaveError("");
        try {
            const res = await fetch(`${API_URL}/${id}`, {
                method: "PATCH",
                headers: { "Content-Type" : "application/json"},
                body: JSON.stringify(data),
            });
            if (!res.ok) throw new Error("Ошибка сервера:" + res.status);
            navigate("/admin/services");
        } catch (err) {
            setSaveError("Не удалось сохранить изменения. " + err.message);
            setSaving(false);
        }
    }

    return (
        <section>
            <AdminPageHeader label="Услуги" title="Редактирование услуги" />
            {loading && <p className="text-gray-500">Загрузка...</p>}
            {loadError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {loadError}.{" "}
                    <Link to="/admin/services" className="font-medium underline">Вернуться к списку</Link>
                    </div>
            )}

            {saveError && (
                <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {saveError}
                </p>
            )}
            {service && (
                <ServiceForm
                key={service.id}
                initial={service}
                deviceTypes={deviceTypes}
                onSubmit={handleSubmit}
                saving={saving}
                />
            )}
                
        </section>
    );
}

export default AdminServicesEdit;