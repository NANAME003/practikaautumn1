import { Link } from "react-router";

// Страница 404: показывается для любого адреса, для которого нет маршрута (path="*")
function NotFoundPage() {
    return (
        <section className="mx-auto max-w-6xl px-6 py-20 text-center">
            <p className="text-6xl font-bold text-emerald-900">404</p>
            <h1 className="mt-4 text-2xl font-bold text-gray-950">Страница не найдена</h1>
            <p className="mt-2 text-gray-500">Возможно, адрес набран с ошибкой или страница была удалена.</p>
            <Link to="/" className="mt-8 inline-block rounded-lg bg-emerald-900 px-6 py-3 text-sm font-medium text-white hover:bg-emerald-800">
                На главную
            </Link>
        </section>
    );
}

export default NotFoundPage;
