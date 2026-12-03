import useFetch from "./useFetch.js";
import { requestsApi } from "../api/requests.js";

// Загружает список заявок с сервера
function useRequests() {
    const { data, setData, loading, error } = useFetch(requestsApi.getAll);
    return { requests: data || [], setRequests: setData, loading, error };
}

export default useRequests;
