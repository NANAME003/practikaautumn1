function Brand({name}) {
    return (
        <div className="flex items-center gap-2">
            <div className=" flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-900 text-sm font-semibold text-white">
                {name[0]}
            </div>
            <span className="text-sm font-semibold uppercase tracking-[0.12em] text-gray-900 sm:tracking-[0.2em]">
                {name}
                </span>
        </div>
    );
}

export default Brand;