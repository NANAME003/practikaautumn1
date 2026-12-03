import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import AdminPageHeader from "../../components/Admin/common/AdminPageHeader.jsx";
import ServiceForm from "../../components/Admin/services/ServiceForm.jsx";
import Alert from "../../components/ui/Alert.jsx";
import Loading from "../../components/ui/Loading.jsx";
import useDeviceTypes from "../../hooks/useDeviceTypes.jsx";
import useFetch from "../../hooks/useFetch.js";
import { servicesApi } from "../../api/services.js";

function AdminServiceEdit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { deviceTypes } = useDeviceTypes();
    // Загружаем одну услугу; [id] — загрузить заново, если id в адресе поменялся
    const { data: service, loading, error: loadError } =
        useFetch(() => servicesApi.getById(id), [id]);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState("");

    async function handleSubmit(data) {
        setSaving(true);
        setSaveError("");
        try {
            await servicesApi.update(id,data);
            navigate("/admin/services");
        } catch (err) {
            setSaveError("Не удалось сохранить изменения. " + err.message);
            setSaving(false);
        }
    }

    return (
        <section>
            <AdminPageHeader label="Услуги" title="Редактирование услуги" />
            {loading && <Loading />}
            {loadError && (
                <Alert>
                    {loadError}{" "}
                    <Link to="/admin/services" className="font-medium underline">Вернуться к списку</Link>
                </Alert>
            )}

            {saveError && <Alert className="mb-4">{saveError}</Alert>}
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

export default AdminServiceEdit;