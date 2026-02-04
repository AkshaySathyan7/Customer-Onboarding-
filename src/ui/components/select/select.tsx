type Props = {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
  required?: boolean;
  error?: string;
};

export const SelectInput = ({
  label,
  value,
  options,
  onChange,
  required,
  error,
}: Props) => {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[11px] font-semibold text-gray-800">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`
          w-full
          px-2.5 py-1.5
          text-[13px]
          border-2 rounded-md bg-white
          focus:outline-none focus:ring-1
          transition
          ${
            error
              ? 'border-red-400 focus:ring-red-200'
              : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200'
          }
        `}
      >
        <option value="">Select</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>

      {error && (
        <span className="text-[10px] font-medium text-red-600">
          {error}
        </span>
      )}
    </div>
  );
};
