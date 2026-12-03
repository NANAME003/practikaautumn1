import {useState} from 'react';
import {ImagePlus, X} from "lucide-react";

const MAX_SIZE_MB = 1;
const MAX_SIZE = MAX_SIZE_MB * 1024 * 1024;

function ImagePicker({value,onChange}) {
    const [error,setError] = useState(""); 

    function handleFile(e) {
        const file = e.target.files[0];
        e.target.value = "";
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Можно выбрать только изображение (JPG, PNG, WebP)");
            return;
        }
        if (file.size > MAX_SIZE) {
            setError(`Файл больше ${MAX_SIZE_MB} МБ, выберите поменьше`);
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            setError("");
            onChange(reader.result);
        };
        reader.onerror = () => setError("Не удалось прочитать файл");
        reader.readAsDataURL(file);
    }

    return (
        <div>
            <span className="block text-sm font-medium text-gray-700">Изображение</span>

            {value ? (
                <div className="relative mt-1 overflow-hidden rounded-xl border border-gray-300">
                    <img src={value} alt="Предпросмотр" className="h-48 w-full object-cover" />
                    <div className="absolute right-2 top-2 flex gap-2">
                        <label htmlFor="image"
                        className="cursor-pointer rounded-lg bg-white/90 px-3 py-1.5 text-xs font-medium text-gray-700 shadow-sm transition-colors hover:bg-white">
                            Заменить
                        </label>
                        <button type="button" onClick={() => onChange("")} aria-label="Удалить изображение"
                        className="rounded-lg bg-white/90 p-1.5 text-gray-700 shadow-sm transition-colors hover:bg-white hover:text-red-600">
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                </div>
    ) : (
        <label htmlFor="image"
        className="mt-1 flex h-48 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 bg-stone-50 text-gray-500 transition-colors hover:border-emerald-700 hover:bg-emerald-50 hover:text-emerald-900">
            <ImagePlus className="h-8 w-8" />
            <span className="text-sm font-medium">Нажмите, чтобы выбрать фото</span>
            <span className="text-xs">JPG, PNG или WebP, до {MAX_SIZE_MB} МБ</span>
        </label>
    )}
    <input id="image" type="file" accept="image/*" onChange={handleFile} className="sr-only" />
    {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
    );
}

export default ImagePicker;