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
      <label className="form-label">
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
          form-input
          ${disabled ? 'form-input-disabled' : ''}
          ${error ? 'form-input-error' : 'form-input-normal'}
        `}
      />

      {error && <span className="form-error-text">{error}</span>}
    </div>
  );
};

