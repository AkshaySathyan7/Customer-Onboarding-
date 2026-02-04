type Props = {
  children: React.ReactNode;
  variant: 'primary' | 'secondary';
  onClick: () => void;
  icon?: React.ReactNode;
};

export const Button = ({ children, variant, onClick, icon }: Props) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`btn-base ${variant === 'primary' ? 'btn-primary' : 'btn-secondary'}`}
    >
      {icon && <span className="w-4 h-4">{icon}</span>}
      {children}
    </button>
  );
};

