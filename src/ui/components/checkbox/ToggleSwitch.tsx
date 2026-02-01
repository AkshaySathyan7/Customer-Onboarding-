type Props = {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
};

export const ToggleSwitch = ({ label, checked, onChange }: Props) => {
  return (
    <div className="toggle-container">
      <span className="toggle-text">{label}</span>

      <label className="toggle">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className="toggle-slider" />
      </label>
    </div>
  );
};
