import { findById } from "../../../utils/lookup.js";
import StatusBadge from "../common/StatusBadge";

function RecentRequests({ requests, services, deviceTypes }) {
    if (requests.length === 0) {
        return <p className="text-sm text-gray-500">Заявок пока нет</p>;
    }


    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="text-xs text-gray-500">
                    <tr className=" border-b border-gray-200">
                        <th className="py-2 pr-4 font-medium">№</th>
                        <th className="py-2 pr-4 font-medium">Клиент</th>
                        <th className="py-2 pr-4 font-medium">Техника</th>
                        <th className="py-2 pr-4 font-medium">Услуга</th>
                        <th className="py-2 pr-4 font-medium">Дата</th>
                        <th className="py-2 font-medium">Статус</th>
                    </tr>
                </thead>
                <tbody>
                    {requests.map((request) => {
                        const service = findById(services, request.serviceId);
                        const type = findById(deviceTypes, request.deviceType);
                       

                        return (
                            <tr key={request.id} className="border-b border-gray-100 last:border-0">
                                <td className="py-3 pr-4 text-gray-500">#{request.id}</td>
                                <td className="py-3 pr-4">
                                    <p className="font-medium text-gray-900">{request.clientName}</p>
                                    <p className="text-xs text-gray-500">{request.phone}</p>
                                </td>
                                <td className="py-3 pr-4 text-gray-700">{type ? type.name : "—"}</td>
                                <td className="py-3 pr-4 text-gray-700">{service ? service.name : "—"}</td>
                                <td className="py-3 pr-4 text-gray-700">{new Date(request.createdAt).toLocaleDateString("ru-RU")}</td>
                                <td className="py-3"><StatusBadge status={request.status} /> </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

export default RecentRequests;