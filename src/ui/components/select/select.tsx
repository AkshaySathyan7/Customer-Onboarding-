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
      <label className="form-label">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`
          form-input
          ${error ? 'form-input-error' : 'form-input-normal'}
        `}
      >
        <option value="">Select</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>

      {error && <span className="form-error-text">{error}</span>}
    </div>
  );
};
