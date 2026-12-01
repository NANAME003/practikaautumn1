import { useState } from "react";
import AdminPageHeader from "../components/Admin/AdminPageHeader";
import RequestsTable from "../components/Admin/RequestsTable";
import RequestDetails from "../components/Admin/RequestDetails";
import STATUSES from "../data/requestStatuses";
import useRequests from "../hooks/useRequests";
import useServices from "../hooks/useServices";
import useDeviceTypes from "../hooks/useDeviceTypes";
import RequestsFilters from "../components/Admin/RequestsFilters";

const API_URL = "http://localhost:3001/requests";



function AdminRequests() {
    const {requests,loading, error, setRequests} = useRequests();
    const {services} = useServices();
    const { deviceTypes } = useDeviceTypes();
    const [status, setStatus] = useState("");
    const [deviceType,setDeviceType] = useState("");
    const [sort, setSort ] = useState("date-desc");
    const [query,setQuery] = useState("");
    const [selectedId,setSelectedId] = useState(null);
    const [saving,setSaving] =useState(false);
    const [actionError, setActionError] = useState("");

    async function changeStatus(id,newStatus) {
        setSaving(true);
        setActionError("");
        try{
            const res= await fetch(`${API_URL}/${id}`, {
                method: "PATCH",
                headers: {"Content-Type" : "application/json"},
                body: JSON.stringify({status: newStatus}),
            });
            if (!res.ok) throw new Error("Ошибка сервера: " + res.status);
            const updated = await res.json();
            setRequests(requests.map((r) => (r.id === updated.id ? updated : r)));
        } catch (err) {
            setActionError("Не удалось изменить статус. " + err.message);
        } finally {
            setSaving(false);
        }
    }


    async function deleteRequest(request) {
        if (!window.confirm(`Удалить заказ #${request.id}?`)) return;
        setSaving(true);
        setActionError("");
        try {
            const res = await fetch(`${API_URL}/${request.id}`, {method: "DELETE"});
            if(!res.ok) throw new Error("Ошибка сервера: " + res.status);
            setRequests(requests.filter((r) => r.id !== request.id));
            setSelectedId(null);
        } catch (err) {
            setActionError("Не удалось удалить заказ. " + err.message);
        } finally {
            setSaving(false);
        }
    }

    function reset() {
        setStatus("");
        setDeviceType("");
        setSort("date-desc");
        setQuery("");
    }

    function selectRequest(id) {
        setSelectedId(id);
        setActionError("");
    }

    function getPrice(request) {
        const service = services.find((s) => s.id === request.serviceId);
        return service ? service.price : 0;
    }

    const filters = [
        {value: "", label: "Все", count:requests.length},
        ...Object.keys(STATUSES).map((key) => ({
            value: key, 
            label:STATUSES[key].label,
            count: requests.filter((r) => r.status === key).length,
        })),
    ];

    const search = query.trim().toLowerCase();
    const base = requests
    .filter((r) => deviceType === "" || r.deviceType === deviceType)
    .filter((r) =>
    r.id.includes(search) ||
    r.clientName.toLowerCase().includes(search) ||
    r.phone.replace(/\s/g, "").includes(search.replace(/\s/g, "")) 
        );

        const statusButtons= [
            {value: "", label: "Все", count: base.length },
            ...Object.keys(STATUSES).map((key) => ({
                value: key,
                label: STATUSES[key].label,
                count: base.filter((r) => r.status === key).length,
            })),
        ];
    const visible = base
    .filter((r) => status === "" || r.status === status)
    .sort((a,b) => {
        if (sort === "date-asc") return a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id);
        if (sort === "price-desc") return getPrice(b) - getPrice(a);
        if (sort === "price-asc") return getPrice(a) - getPrice(b);
        return b.createdAt.localeCompare(a.createdAt) || b.id.localeCompare(a.id);
    });
    
    const selected = requests.find((r) => r.id === selectedId);

    return (
        <section>
            <AdminPageHeader label="Управление" title="Заказы" />

            {loading && <p className="text-gray-500">Загрузка...</p>}
            {error && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    Не удалось загрузить заказы: {error}. 
                </p> 
            )}

            {!loading && !error && (
                <>
                <RequestsFilters
                statusButtons={statusButtons}
                status={status}
                onStatusChange={setStatus}
                deviceTypes={deviceTypes}
                deviceType={deviceType}
                onDeviceTypeChange={setDeviceType}
                sort={sort}
                onSortChange={setSort}
                query={query}
                onQueryChange={setQuery}
                shown={visible.length}
                total={requests.length}
                onReset={reset}
                />

                <div className="grid items-start gap-4 xl:grid-cols-[1fr_320px]">
                    <RequestsTable
                    requests={visible}
                    services={services}
                    deviceTypes={deviceTypes}
                    selectedId={selectedId}
                    onSelect={setSelectedId}
                    />
                    <RequestDetails
                    request={selected}
                    services={services}
                    deviceTypes={deviceTypes}
                    onClose={() => selectRequest(null)}
                    onChangeStatus={changeStatus}
                    onDelete={deleteRequest}
                    saving={saving}
                    actionError={actionError}
                    />
                </div>
                </>
            )}
        </section>
    );
}

export default AdminRequests;