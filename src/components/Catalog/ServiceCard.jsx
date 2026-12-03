import { formatPrice } from "../../utils/format.js";
import { Link } from "react-router";
import DeviceIcon from "../DeviceTypes/DeviceIcon.jsx";

function ServiceCard({ id, name, price, duration, description, deviceType, deviceTypeName, image }) {
  return (
    <div className="flex w-full min-w-0 flex-col rounded-2xl border border-gray-200 bg-white p-5">
      {image && (
        <img src={image} alt={name} className="mb-4 h-40 w-full rounded-xl object-cover" />
      )}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-900">
          <DeviceIcon type={deviceType} className="h-6 w-6" />
        </div>
        <p className="text-xs text-gray-400">{deviceTypeName}</p>
      </div>
      <h3 className="mt-3 text-base font-medium text-gray-900">{name}</h3>
      <p className="mt-2 text-sm leading-6 text-gray-500">{description}</p>

      <div className="mt-auto flex  flex-wrap items-center justify-between gap-2 pt-4">
        <span className="text-base font-medium text-gray-900">
          от {formatPrice(price)}
        </span>
        <span className="text-xs text-gray-500">Срок: {duration}</span>
      </div>

      {/* Ведёт на форму заявки и передаёт id услуги в адресе (?service=...).
          Сама форма появится на этапе 3. */}
      <Link
        to={`/request?service=${id}`}
        className="mt-5 rounded-lg bg-emerald-900 px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-emerald-800"
      >
        Записаться на ремонт
      </Link>
    </div>
  );
}

export default ServiceCard;
