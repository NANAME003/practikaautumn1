import {useEffect, useState } from "react";
import { deviceTypesApi} from "../api/deviceTypes.js";



function useDeviceTypes() {
    const [deviceTypes, setDeviceTypes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        deviceTypesApi.getAll()
        .then((data) => {
            setDeviceTypes(data);
            setLoading(false);
        })
        .catch((err) => {
            setError(err.message);
            setLoading(false);
        });
    },[]);

    return {deviceTypes, loading, error};
}

export default useDeviceTypes;