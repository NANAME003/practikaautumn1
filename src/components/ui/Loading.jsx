import { Loader2 } from "lucide-react";

// Надпись «Загрузка...» с крутящейся иконкой
function Loading({ text = "Загрузка...", className = "" }) {
    return (
        <p className={`flex items-center gap-2 text-sm text-gray-500 ${className}`}>
            <Loader2 className="h-4 w-4 animate-spin" />
            {text}
        </p>
    );
}

export default Loading;
