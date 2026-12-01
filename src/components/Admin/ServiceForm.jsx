import {Link} from "react-router";
import {useState} from "react";
import ServiceCard from "../Catalog/ServiceCard.jsx";

const EMPTY = {name: "", deviceType: "",price: "", duration: "", description: ""};

function ServiceForm({deviceTypes, onSubmit, initial = EMPTY, saving = false }) {

    const [form,setForm] = useState(initial);
    function handleChange(e) {
        const {name,value} = e.target;
        setForm({...form,[name]: value });
    
    }
    function handleSubmit(e) {
        e.preventDefault();
        onSubmit({...form,price: Number(form.price)});
    }

    function handleReset() {
        setForm(initial);
    }
    const type = deviceTypes.find((t) => t.id === form.deviceType );

    return (
        <div className=" grid items-start gap-6 lg:grid-cols-[1fr_300px]">
        <form onSubmit={handleSubmit} className="max-w-2xl space-y-5 rounded-2xl border border-gray-300 bg-white p-6 shadow-sm">
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Название услуги</label>
                <input 
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Например: Замена экрана смартфона"
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-emerald-700" />
                </div>

                <div> 
                    <label htmlFor="deviceType" className="block text-sm font-medium text-gray-700">Вид техники</label>
                    <select id="deviceType"
                    name="deviceType"
                    value={form.deviceType}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-700">
                    <option value="" disabled>Выберите вид техники</option>
                    {deviceTypes.map((t) => (
                        <option key={t.id} value={t.id}>{t.name}</option> 
                    ))}
                    </select>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label htmlFor="price" className="block text-sm font-medium text-gray-700">Стоимость, P</label>
                        <input id="price"
                        name="price"
                        type="number"
                        min="0"
                        step="50"
                        value={form.price}
                        onChange={handleChange}
                        placeholder="0"
                        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-emerald-700" />
                    </div>
                    <div>
                        <label htmlFor="duration" className="block text-sm font-medium text-gray-700">Срок выполнения</label>
                        <input 
                        id="duration"
                        name="duration"
                        type="text"
                        value={form.duration}
                        onChange={handleChange}
                        placeholder="Например: 1-2 дня"
                        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-emerald-700" />
                    </div>
                </div>

                
                    <label htmlFor="description" className="block text-sm  font-medium text-gray-700">Описание</label>
                    <textarea
                    id="description"
                    name="description"
                    rows="4"
                    maxLength="300"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Что входит в услугу"
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-emerald-700" />
                    <p className="text-xs text-gray-500">{form.description.length}/300</p>

                <div className="flex flex-wrap gap-3 border-t border-gray-200 pt-5">
                    <button type="submit" disabled={saving} className="rounded-lg bg-emerald-900 px-5 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50">
                        {saving ? "Сохранение..." : "Сохранить услугу"}
                    </button>
                    <button type="button" onClick={handleReset} className="rounded-lg border border-gray-300 px-5 py-2 text-sm text-gray-700 hover:bg-stone-50">
                        Очистить
                    </button>
                    <Link to="/admin/services" className="rounded-lg border border-gray-300 px-5 py-2 text-sm text-gray-700 hover:bg-stone-50">
                        Отмена
                    </Link>
                </div>
        </form>

        <aside>
            <p className="mb-2 text-sm font-medium text-gray-500">Так услуга будет выглядеть в каталоге</p>
            <div className="pointer-events-none">
                <ServiceCard
                name={form.name || "Название услуги"}
                deviceType={form.deviceType}
                deviceTypeName={type ? type.name : "Вид техники"}
                price={Number(form.price) || 0}
                duration={form.duration || "-"}
                description={form.description || "Описание услуги"} />
            </div>
        </aside>
        </div>

    );
}

export default ServiceForm;