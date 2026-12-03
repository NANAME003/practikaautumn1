import { useEffect, useState } from "react";
import { servicesApi} from "../api/services.js";

function useServices() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        servicesApi.getAll()
        .then((data) => {
            setServices(data);
            setLoading(false);
        })
        .catch((err) => {
            setError(err.message);
            setLoading(false);
        });
    }, []);

    return { services, loading, error, setServices };
}

export default useServices;
