import { useEffect, useState} from "react";
import { requestsApi} from "../api/requests.js";



function useRequests() {
    const [requests,setRequests] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState("");

    useEffect(() => {
        requestsApi.getAll()
        .then((data) => {
            setRequests(data);
            setLoading(false);
        })
        .catch((err) => {
            setError(err.message);
            setLoading(false);
        });
    }, []);
    return {requests,loading,error, setRequests};
}


export default useRequests;