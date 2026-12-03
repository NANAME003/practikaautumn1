// 3500 → "3 500 ₽"
export function formatPrice(value) {
    return `${value.toLocaleString("ru-RU")} ₽`;
}
