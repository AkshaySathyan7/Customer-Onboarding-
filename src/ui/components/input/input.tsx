type Props = {
  label: string;
  value: string;
  onChange?: (v: string) => void;
  type?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  placeholder?:string;
};

export const TextInput = ({
  label,
  value,
  onChange,
  type = 'text',
  disabled,
  required,
  placeholder,
  error,
}: Props) => {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[11px] font-semibold text-gray-800">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>

      <input
        type={type}
        value={value}
        disabled={disabled}
         placeholder={placeholder} 
        onChange={(e) => onChange?.(e.target.value)}
        className={`
          w-full
          px-2.5 py-1.5
          text-[13px]
          border-2 rounded-md
          focus:outline-none focus:ring-1
          transition
          ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
          ${
            error
              ? 'border-red-400 focus:ring-red-200'
              : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200'
          }
        `}
      />

      {error && (
        <span className="text-[10px] font-medium text-red-600">
          {error}
        </span>
      )}
    </div>
  );
};
