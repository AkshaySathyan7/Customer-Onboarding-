type Props = {
  label: string;
  value: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  type?: 'text' | 'date' | 'tel' | 'number';
  disabled?: boolean;
  required?: boolean;
  size?: 'sm' | 'md' | 'lg';
    max?: string;             

};

export const TextInput = ({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  disabled,
  required,
  size = 'md',
}: Props) => {
  return (
    <div className={`field ${size}`}>
      <label>
        {label}
        {required && <span className="required">*</span>}
      </label>

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </div>
  );
};
