import { findById } from "../../../utils/lookup.js";
import { formatPrice } from "../../../utils/format.js";
import StatusBadge from "../common/StatusBadge";

function RequestsTable({ requests, services, deviceTypes, selectedId, onSelect}) {
    if(requests.length === 0) {
        return(
            <div className="rounded-2xl border border-gray-300 bg-white p-8 text-center text-sm text-gray-500">
                Заказов не найдено
            </div>
        );
    }

    return(
        <div className="overflow-x-auto rounded-2xl border border-gray-300 bg-white shadow-sm">
            <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="border-b border-gray-200 bg-stone-50 text-xs uppercase tracking-wider text-gray-500">
                    <tr>
                        <th scope="col" className="px-4 py-3 font-medium">№</th>
                        <th scope="col" className="px-4 py-3 font-medium">Клиент</th>
                        <th scope="col" className="px-4 py-3 font-medium">Услуга</th>
                        <th scope="col" className="px-4 py-3 font-medium">Дата</th>
                        <th scope="col" className="px-4 py-3 text-right font-medium">Сумма</th>
                        <th scope="col" className="px-4 py-3 font-medium">Статус</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {requests.map((request) => {
                        const service = findById(services, request.serviceId);
                        const type = findById(deviceTypes, request.deviceType);
                        const isSelected = request.id === selectedId;

                        return (
                            <tr key={request.id} onClick={() => onSelect(request.id)} className={`cursor-pointer ${isSelected ? "bg-emerald-50" : "hover:bg-stone-50"}`}>
                                <td className="px-4 py-3 text-gray-500">#{request.id}</td>
                                <td className="px-4 py-3">
                                    <p className="font-medium text-gray-900">{request.clientName}</p>
                                    <p className="whitespace-nowrap text-xs text-gray-500">{request.phone}</p>
                                </td>
                                <td className="px-4 py-3">
                                    <p className="text-gray-900">{service ? service.name : "-"}</p>
                                    <p className="text-xs text-gray-500">{type ? type.name : "-"}</p>
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-gray-700">
                                    {new Date(request.createdAt).toLocaleDateString("ru-RU")}
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-right font-medium text-gray-900">
                                    {service ? formatPrice(service.price): "-"}
                                </td>
                                <td className="px-4 py-3"><StatusBadge status={request.status} /></td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    )
}

export default RequestsTable;