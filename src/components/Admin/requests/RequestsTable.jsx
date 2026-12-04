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
            <table className="w-full text-left text-sm sm:min-w-[640px]">
                <thead className="border-b border-gray-200 bg-stone-50 text-xs uppercase tracking-wider text-gray-500">
                    <tr>
                        <th scope="col" className="px-4 py-3 font-medium">№</th>
                        <th scope="col" className="px-4 py-3 font-medium">Клиент</th>
                        <th scope="col" className="hidden px-4 py-3 font-medium md:table-cell">Услуга</th>
                        <th scope="col" className="hidden px-4 py-3 font-medium sm:table-cell">Дата</th>
                        <th scope="col" className="hidden px-4 py-3 text-right font-medium sm:table-cell">Сумма</th>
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
                                <td className="hidden px-4 py-3 md:table-cell">
                                    <p className="text-gray-900">{service ? service.name : "-"}</p>
                                    <p className="text-xs text-gray-500">{type ? type.name : "-"}</p>
                                </td>
                                <td className="hidden whitespace-nowrap px-4 py-3 text-gray-700 sm:table-cell">
                                    {new Date(request.createdAt).toLocaleDateString("ru-RU")}
                                </td>
                                <td className="hidden whitespace-nowrap px-4 py-3 text-right font-medium text-gray-900 sm:table-cell">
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