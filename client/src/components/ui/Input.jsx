import { forwardRef } from "react";

const Input = forwardRef(
  (
    {
      label,
      error,
      helper,
      icon: Icon,
      className = "",
      type = "text",
      ...props
    },
    ref
  ) => {
    return (
      <div className={className}>
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {Icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <Icon className="w-5 h-5" />
            </div>
          )}
          <input
            ref={ref}
            type={type}
            className={`
            w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl
            focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20
            transition-all duration-200 outline-none
            placeholder:text-gray-400
            ${Icon ? "pl-11" : ""}
            ${
              error
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                : ""
            }
          `}
            {...props}
          />
        </div>
        {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
        {helper && !error && (
          <p className="mt-1.5 text-sm text-gray-500">{helper}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
