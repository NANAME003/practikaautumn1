import { useState} from "react";
import {Link} from "react-router";
import AdminPageHeader from "../../components/Admin/common/AdminPageHeader";
import ServiceForm from "../../components/Admin/services/ServiceForm";
import useDeviceTypes from "../../hooks/useDeviceTypes";
import { servicesApi } from "../../api/services.js";
import Alert from "../../components/ui/Alert.jsx";


function AdminServiceCreate() {
    const {deviceTypes} = useDeviceTypes();
    const [saving,setSaving] = useState(false);
    const [error,setError] = useState("");
    const [saved,setSaved] = useState(null);
    const [formKey,setFormKey] = useState(0);

     async function handleSubmit(data) {
        setSaving(true);
        setError("");
        setSaved(null);
        try{
            const created = await servicesApi.create(data);
            setSaved(created);
            setFormKey(formKey + 1);
        } catch (err) {
            setError("Не удалось сохранить услугу. " + err.message);
        } finally {
            setSaving(false);
        }
    }

    return (
        <section>
            <AdminPageHeader label="Услуги" title="Новая услуга" />

            {saved && (
                <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                    Услуга «{saved.name}» сохранена (№ {saved.id}).{" "}
                    <Link to={`/services?type=${saved.deviceType}`} className="font-medium underline">
                        Открыть в каталоге 
                    </Link>
                </div>
            )}
            {error && <Alert className="mb-4">{error}</Alert>}
            <ServiceForm key={formKey} deviceTypes={deviceTypes} onSubmit={handleSubmit} saving={saving} />
        </section>
    );
}

export default AdminServiceCreate;