import { useEffect, useState } from "react";

// Общий хук загрузки данных.
// load — функция, которая возвращает Promise с данными (например, servicesApi.getAll).
// deps — когда загружать заново (как второй аргумент useEffect). По умолчанию один раз.
function useFetch(load, deps = []) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        setLoading(true);
        setError("");
        load()
            .then((result) => setData(result))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, deps);

    return { data, setData, loading, error };
}

export default useFetch;
