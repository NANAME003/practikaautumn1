// Красная плашка с сообщением об ошибке
function Alert({ children, className = "" }) {
    return (
        <div role="alert"
            className={`rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 ${className}`}>
            {children}
        </div>
    );
}

export default Alert;
