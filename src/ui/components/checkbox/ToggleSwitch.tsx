type Props = {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
};

export const ToggleSwitch = ({ label, checked, onChange }: Props) => {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-gray-700">
        {label}
      </span>

      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          className="sr-only peer"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />

        {/* Track */}
        <div className="w-9 h-5 bg-gray-300 rounded-full peer-checked:bg-blue-600 transition" />

        {/* Knob */}
        <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-4" />
      </label>
    </div>
  );
};
