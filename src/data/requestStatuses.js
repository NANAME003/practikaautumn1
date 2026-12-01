const STATUSES ={
    new: { label: "Новая", className: "bg-amber-50 text-amber-700" },
    in_progress: { label: "В работе", className: "bg-sky-50 text-sky-700"},
    done: {label: "Выполнена", className:"bg-emerald-50 text-emerald-700"},
};

export const ACTIONS ={
    new : [
        { to: "in_progress", label: "Взять в работу"},
    ],
    in_progress: [
        {to: "done", label: "Завершить ремонт"},
        {to: "new", label:"Вернуть в новые"},
    ],
    done: [
        {to: "in_progress", label:"Вернуть в работу"},
    ],
};

export default STATUSES;