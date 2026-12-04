import {Search, RotateCcw } from "lucide-react";

function RequestsFilters({
    statusButtons, status, onStatusChange,deviceTypes,deviceType, onDeviceTypeChange,
    sort, onSortChange,query,onQueryChange,shown,total,onReset,
}) {
    return (
        <div className="mb-4 space-y-3 rounded-2xl border border-gray-300 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap gap-2">
                {statusButtons.map((b) => (
                    <button key={b.value} 
                    type="button" 
                    onClick={() => onStatusChange(b.value)}
                    className={` rounded-full border px-3 py-1.5 text-sm ${ status === b.value
                    ? "border-emerald-900 bg-emerald-900 text-white"
                    : "border-gray-300 bg-white text-gray-700 hover:bg-stone-50"
                    }`}>
                        {b.label} <span className="opacity-70">{b.count}</span>
                    </button>
                ))}
            </div>

            <div className="flex flex-wrap gap-3">
                <label className="relative min-w-[220px] flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input 
                    type="search"
                    value={query}
                    onChange={(e) => onQueryChange(e.target.value)}
                    placeholder="№ заказа, имя или телефон"
                    className="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-gray-500" />
                </label>

                <select 
                value={deviceType}
                onChange={(e) => onDeviceTypeChange(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-gray-500 sm:w-auto">
                
                <option value=""> Вся техника</option>
                {deviceTypes.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                ))}
                </select>

                <select value={sort} 
                onChange={(e) => onSortChange(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-gray-500 sm:w-auto">
                    <option value="date-desc">Сначала новые</option>
                    <option value="date-asc">Сначала старые</option>
                    <option value="price-desc">Сначала дорогие</option>
                    <option value="price-asc">Сначала дешёвые</option>
                </select>
            </div>
            
            <div className="flex items-center justify-between text-sm text-gray-500">
                <span>Показано: {shown} из {total}</span>
                <button 
                type="button"
                onClick={onReset}
                className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900">
                    <RotateCcw className="h-4 w-4" /> Сбросить
                </button>
            </div>
        </div>

    );
}

export default RequestsFilters;