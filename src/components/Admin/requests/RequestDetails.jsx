import { findById } from "../../../utils/lookup.js";
import { formatPrice } from "../../../utils/format.js";
import { useEffect, useRef } from "react";
import {X, Trash2} from "lucide-react";
import StatusBadge from "../common/StatusBadge";
import {ACTIONS} from "../../../data/requestStatuses";

function RequestDetails({request, services, deviceTypes, onClose, onChangeStatus, onDelete,saving, actionError}) {
    // Хуки — до любого return: React вызывает их в одном и том же порядке при каждом рендере
    const ref = useRef(null);
    // На узком экране (< 1280px, пока нет xl-сетки) карточка стоит под таблицей — прокручиваем к ней
    useEffect(() => {
        if (request && window.innerWidth < 1280) {
            ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }, [request?.id]);

    if(!request) {
        return(
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-6 text-center text-sm text-gray-500">
                Выберите заказ в таблице, чтобы увидеть подробности
            </div>
        );
    }

    const service = findById(services, request.serviceId);
    const type = findById(deviceTypes, request.deviceType);
    const actions = ACTIONS[request.status] || [];

    const rows = [
        {label: "Клиент", value: request.clientName},
        {label: "Телефон", value: request.phone },
        {label: "Техника", value: type ? type.name : "-"},
        {label: "Услуга", value: service ? service.name : "-"},
        {label: "Срок", value: service ? service.duration : "-"},
        {label: "Дата заявки", value: new Date(request.createdAt).toLocaleDateString("ru-RU") },
    ];

    return (
        <div ref={ref} className="scroll-mt-4 rounded-2xl border border-gray-300 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm text-gray-500">Заказ</p>
                    <h2 className="text-xl font-semibold text-gray-900">#{request.id}</h2>
                </div>
                <button type="button" onClick={onClose} aria-label="Закрыть"
                className="rounded-lg p-1.5 text-gray-500 hover:bg-stone-100 hover:text-gray-900">
                    <X className="h-4 w-4" />
                </button>
            </div>

            <div className="mt-3"><StatusBadge status={request.status} /> </div>
            <dl className="mt-5 space-y-3 text-sm">
                {rows.map((row) => (
                    <div key={row.label} className="flex justify-between gap-4">
                        <dt className="text-gray-500">{row.label}</dt>
                        <dd className="text-right font-medium text-gray-900">{row.value}</dd>
                    </div>
                ))}
            </dl>
            <div className="mt-5 rounded-xl bg-stone-50 p-4">
                <p className="text-xs text-gray-500">Описание неисправности</p>
                <p className="mt-1 text-sm text-gray-900">{request.problem}</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-gray-200 pt-4">
                <span className="text-sm text-gray-500">Стоимость</span>
                <span className="text-xl font-semibold text-gray-900">
                    {service ? formatPrice(service.price): "-"}
                </span>
            </div>

             <div className="mt-5 space-y-2 border-t border-gray-200 pt-4">
                {actions.map((action, index) => (
                    <button key={action.to}
                    type="button"
                    disabled={saving}
                    onClick={() => onChangeStatus(request.id, action.to)}
                    className={`w-full rounded-lg px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 ${index === 0
                    ? "bg-emerald-900 text-white hover:bg-emerald-800"
                    : "border border-gray-300 bg-white text-gray-700 hover:bg-stone-50"}`}
                    >
                        {saving ? "Сохранение..." : action.label}
                    </button>
                ))}

                <button 
                    type="button"
                    disabled={saving}
                    onClick={() => onDelete(request)}
                    className="flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50">
                        <Trash2 className="h-4 w-4"/> Удалить заказ
                    </button>
                    {actionError && <p className="text-sm text-red-600">{actionError}</p>}
             </div>
        </div>
    );
}

export default RequestDetails;