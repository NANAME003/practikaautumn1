import useFetch from "./useFetch.js";
import { servicesApi } from "../api/services.js";

// Загружает список услуг с сервера
function useServices() {
    const { data, setData, loading, error } = useFetch(servicesApi.getAll);
    return { services: data || [], setServices: setData, loading, error };
}

export default useServices;
