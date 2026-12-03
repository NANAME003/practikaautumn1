import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import {SlidersHorizontal} from "lucide-react";
import FilterPanel from "../components/Catalog/FilterPanel.jsx";
import ServiceGrid from "../components/Catalog/ServiceGrid.jsx";
import CatalogToolbar from "../components/Catalog/CatalogToolbar.jsx";
import useServices from "../hooks/useServices.jsx";
import useDeviceTypes from "../hooks/useDeviceTypes.jsx";
import Alert from "../components/ui/Alert.jsx";
import Loading from "../components/ui/Loading.jsx";

const PRICE_LIMIT = 10000;


function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {services, loading, error } = useServices();
  const {deviceTypes, loading: typesLoading, error:typesError} = useDeviceTypes();
  // Вид техники хранится в адресе (?type=...), а не в состоянии:
  // так фильтр всегда совпадает с адресом и работает кнопка «Назад»
  const deviceType = searchParams.get("type") ?? "";
  function setDeviceType(value) {
    const next = new URLSearchParams(searchParams);   // остальные параметры (?q=) оставляем
    if (value) next.set("type", value); else next.delete("type");
    setSearchParams(next);
  }

  // Текст поиска — в состоянии, чтобы при быстром наборе не терялись буквы.
  // Из адреса (?q=...) берём его только когда он меняется: например, после поиска в шапке
  const urlQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  const [maxPrice, setMaxPrice] = useState(PRICE_LIMIT);
  const [sort, setSort] = useState("name");
  const [showFilters, setShowFilters]= useState(false);
  const activeType = deviceTypes.some((t) => t.id === deviceType) ? deviceType : "";

  
  const filtered = services.filter(
    (s) =>
      (activeType === "" || s.deviceType === activeType) &&
      s.price <= maxPrice &&
      s.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  
  const sorted = [...filtered].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;

    return a.name.localeCompare(b.name, "ru");
  });

  function reset() {
    setSearchParams({});          // убираем и вид техники, и поиск из адреса
    setQuery("");
    setMaxPrice(PRICE_LIMIT);
    setSort("name");
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <p className="text-sm text-gray-500">Каталог</p>
      <h1 className="text-2xl font-bold sm:text-3xl">Услуги сервисного центра</h1>

      {(loading || typesLoading) && <Loading className="mt-6" />}
      {(error || typesError) && (
        <Alert className="mt-6">Не удалось загрузить услуги. {error || typesError}</Alert>
      )}

      {!loading && !typesLoading && !error && !typesError && (
        <div className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-[260px_1fr] lg:gap-8">
          <button type="button" onClick={() => setShowFilters(!showFilters)} className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 lg:hidden">
            <SlidersHorizontal className="h-4 w-4" />
            {showFilters ? "Скрыть фильтры" : "Показать фильтры"}
            </button>
            <div className={showFilters ? "block":"hidden lg:block"}>
          <FilterPanel
            options={deviceTypes}
            selected={activeType}
            onSelectedChange={setDeviceType}
            maxPrice={maxPrice}
            onMaxPriceChange={setMaxPrice}
            priceLimit={PRICE_LIMIT}
            onReset={reset}
          />
          </div>
          <div>
            
            <CatalogToolbar
              count={filtered.length}
              total={services.length}
              query={query}
              onQueryChange={setQuery}
              sort={sort}
              onSortChange={setSort}
            />
            <ServiceGrid items={sorted} deviceTypes={deviceTypes} onReset={reset} />
          </div>
        </div>
      )}
    </section>
  );
}

export default ServicesPage;
