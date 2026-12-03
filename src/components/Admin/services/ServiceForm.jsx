import { findById } from "../../../utils/lookup.js";
import {Link} from "react-router";
import {useState} from "react";
import { Save,RotateCcw, Loader2 } from "lucide-react";
import ServiceCard from "../../Catalog/ServiceCard.jsx";
import Alert from "../../ui/Alert.jsx";
import ImagePicker from "./ImagePicker.jsx";

const EMPTY = {name: "", deviceType: "",price: "", duration: "", description: "", image: ""};

function validate(values) {
    const errors = {};
    const name = values.name.trim();
    const price = Number(values.price);

    if (name === "") {
        errors.name = "Введите название услуги";
    } else if (name.length < 3) {
        errors.name = "Название должно быть не короче 3 символов";
    }

    if (values.deviceType === "") {
        errors.deviceType = "Выберите вид техники";
    }

    if (values.price === "") {
        errors.price = "Укажите стоимость";
    } else if (!Number.isInteger(price) || price <= 0) {
        errors.price = "Стоимость должна быть целым числом больше 0";
    } else if (price > 10000) {
        errors.price = "Стоимость не может быть больше 10000";
    }

    if (values.duration.trim() === "") {
        errors.duration = "Укажите срок выполнения";
    }

    const description = values.description.trim();
    if (description === "") {
        errors.description = "Опишите услугу";
    } else if (description.length < 10) {
        errors.description = "Описание должно быть не короче 10 символов";
    }

    return errors;
}

function ServiceForm({deviceTypes, onSubmit, initial = EMPTY, saving = false }) {

    const [form,setForm] = useState({...EMPTY, ...initial});
    const isEdit = Boolean(initial.id);
    const [errors, setErrors] = useState({});
    function handleChange(e) {
        const {name,value} = e.target;
        setForm({...form,[name]: value });
        setErrors({...errors, [name]: ""});
    
    }

    function handleImageChange(image) {
        setForm({...form, image});
    }
    function handleSubmit(e) {
        e.preventDefault();
        const newErrors = validate(form);
        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) return ;
        onSubmit({...form, name: form.name.trim(),price: Number(form.price)});
    }

    function handleReset() {
        setForm({...EMPTY, ...initial});
        setErrors({});
    }

    function fieldClass(field) {
        return `mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:ring-4
        ${errors[field] 
            ? "border-red-500 focus:border-red-600 focus:ring-red-100" 
            : "border-gray-300 focus:border-emerald-700 focus:ring-emerald-100"}`;
    }
    const type = findById(deviceTypes, form.deviceType);
    const errorCount = Object.values(errors).filter((msg) => msg).length;

    return (
        <div className=" grid items-start gap-6 lg:grid-cols-[1fr_300px]">
        <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-2xl border border-gray-300 bg-white p-6 shadow-sm">
            {errorCount > 0 && (
                <Alert>Проверьте форму: ошибок — {errorCount}</Alert>
            )}
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Название услуги</label>
                <input 
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                aria-invalid={errors.name ? "true" : "false"}
                placeholder="Например: Замена экрана смартфона"
                className={fieldClass("name")} />
                {errors.name && <p className = "mt-1 text-sm text-red-600">{errors.name}</p>}
                </div>

                <div> 
                    <label htmlFor="deviceType" className="block text-sm font-medium text-gray-700">Вид техники</label>
                    <select id="deviceType"
                    name="deviceType"
                    value={form.deviceType}
                    onChange={handleChange}
                    aria-invalid={errors.deviceType ? "true" : "false"}
                    className={`${fieldClass("deviceType")} bg-white`} >
                    <option value="" disabled>Выберите вид техники</option>
                    {deviceTypes.map((t) => (
                        <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                    </select>
                    {errors.deviceType && <p className="mt-1 text-sm text-red-600">{errors.deviceType}</p>}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label htmlFor="price" className="block text-sm font-medium text-gray-700">Стоимость, ₽</label>
                        <input id="price"
                        name="price"
                        type="number"
                        min="0"
                        step="50"
                        value={form.price}
                        onChange={handleChange}
                        aria-invalid={errors.price ? "true" : "false"}
                        placeholder="0"
                        className={fieldClass("price")} />
                        {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price}</p>}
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
                        aria-invalid={errors.duration ? "true" : "false"}
                        className={fieldClass("duration")} />
                        {errors.duration && <p className="mt-1 text-sm text-red-600">{errors.duration}</p>}
                    </div>
                </div>
                <div>
                    <label htmlFor="description" className="block text-sm  font-medium text-gray-700">Описание</label>
                    <textarea
                    id="description"
                    name="description"
                    rows="4"
                    maxLength="300"
                    value={form.description}
                    onChange={handleChange}
                    aria-invalid={errors.description ? "true" : "false"}
                    placeholder="Что входит в услугу"
                    className={fieldClass("description")} />
                    <div className="mt-1 flex justify-between gap-4 text-sm">
                        <span className="text-red-600">{errors.description}</span>
                        <span className="shrink-0 text-xs text-gray-500">{form.description.length}/300</span>
                    </div>
                </div>

                <ImagePicker value={form.image} onChange={handleImageChange} />

                <div className="flex flex-wrap gap-3 border-t border-gray-200 pt-5">
                    <button type="submit" disabled={saving} 
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-800 focus:outline-none focus-visible:ring-4
  focus-visible:ring-emerald-200 disabled:cursor-not-allowed disabled:opacity-50">
                        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                        {saving ? "Сохранение..." : isEdit ? "Сохранить изменения" : "Сохранить услугу"}
                    </button>
                    <button type="button" onClick={handleReset} 
                    className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-2 text-sm text-gray-700 transition-colors hover:bg-stone-50">
                        <RotateCcw className="h-4 w-4" />
                        {isEdit ? "Отменить правки" : "Очистить"}
                    </button>
                    <Link to="/admin/services" className="rounded-lg border border-gray-300 px-5 py-2 text-sm text-gray-700 hover:bg-stone-50">
                        Отмена
                    </Link>
                </div>
        </form>

        <aside className="lg:sticky lg:top-6">
            <p className="mb-2 text-sm font-medium text-gray-500">Так услуга будет выглядеть в каталоге</p>
            <div className="pointer-events-none">
                <ServiceCard
                name={form.name || "Название услуги"}
                deviceType={form.deviceType}
                deviceTypeName={type ? type.name : "Вид техники"}
                price={Number(form.price) || 0}
                image={form.image}
                duration={form.duration || "-"}
                description={form.description || "Описание услуги"} />
            </div>
        </aside>
        </div>

    );
}

export default ServiceForm;