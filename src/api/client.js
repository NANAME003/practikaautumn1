const BASE_URL = "http://localhost:3001";

async function request(path, { method ="GET", body } = {}) {
    const options = {method };
    if (body !== undefined) {
        options.headers = { "Content-Type" : "application/json" };
        options.body = JSON.stringify(body);
    }
    
    let res;
    try {
        res = await fetch(BASE_URL + path, options);
    } catch {
        throw new Error("Нет связи с сервером. Запущен ли сервер?");
    }

    if (res.status === 404) throw new Error("Запись не найдена");
    if (!res.ok) throw new Error("Ошибка сервера: " + res.status);

    const text = await res.text();
    return text ? JSON.parse(text) : null;
}

export function createResource(path) {
    return {
        getAll: () => request(path),
        getById: (id) => request(`${path}/${id}`),
        create: (data) => request(path, {method: "POST", body: data}),
        update: (id,data) => request (`${path}/${id}`, {method: "PATCH" , body: data}),
        remove: (id) => request(`${path}/${id}`, { method: "DELETE"}),
     };
}