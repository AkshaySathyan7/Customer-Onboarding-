type Props = {
  text: string;
  variant: 'primary' | 'secondary';
  icon?: string; // bootstrap icon class name
  onClick: () => void;
};

export const Button = ({ text, variant, icon, onClick }: Props) => {
  return (
    <button
      type="button"
      className={`btn btn-${variant}`}
      onClick={onClick}
    >
      {icon && (
        <span className="btn-icon">
          <i className={icon}></i>
        </span>
      )}
      <span>{text}</span>
    </button>
  );
};
