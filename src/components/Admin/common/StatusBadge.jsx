import STATUSES from "../../../data/requestStatuses.js";

function StatusBadge({ status }) {
    const item = STATUSES[status] || {label: status, className: "bg-gray-100 text-gray-700"};

    return (
        <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${item.className}`}>
            {item.label}
        </span>
    );
}

export default StatusBadge;