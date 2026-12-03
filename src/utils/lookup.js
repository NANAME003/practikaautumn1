// Находит элемент списка по id (или undefined, если такого нет)
export function findById(list, id) {
    return list.find((item) => item.id === id);
}
