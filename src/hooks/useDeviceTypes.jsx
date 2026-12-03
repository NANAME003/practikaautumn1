import useFetch from "./useFetch.js";
import { deviceTypesApi } from "../api/deviceTypes.js";

// Загружает справочник видов техники с сервера
function useDeviceTypes() {
    const { data, setData, loading, error } = useFetch(deviceTypesApi.getAll);
    return { deviceTypes: data || [], setDeviceTypes: setData, loading, error };
}

export default useDeviceTypes;
