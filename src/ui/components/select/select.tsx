type Option = {
  label: string;
  value: string;
};

type Props = {
  label: string;
  value: string;
  options: Option[];
  onChange: (v: string) => void;
  required?: boolean;
  size?: 'sm' | 'md' | 'lg';
};

export const SelectInput = ({
  label,
  value,
  options,
  onChange,
  required,
  size = 'md',
}: Props) => {
  return (
    <div className={`field ${size}`}>
      <label>
        {label}
        {required && <span className="required">*</span>}
      </label>

      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Select</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
};
