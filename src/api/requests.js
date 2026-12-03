import { createResource } from "./client.js";

const base = createResource("/requests");

export const requestsApi = {
    ...base,
    changeStatus: (id,status) => base.update(id,{status}),
};