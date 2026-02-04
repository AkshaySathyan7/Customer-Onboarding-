type Props = {
  children: React.ReactNode;
  variant: 'primary' | 'secondary';
  onClick: () => void;
  icon?: React.ReactNode;
};

export const Button = ({ children, variant, onClick, icon }: Props) => {
  const base =
    'inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition';

  const styles = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
  };

  return (
    <button
      type="button"
      className={`${base} ${styles[variant]}`}
      onClick={onClick}
    >
      {icon && <span className="w-4 h-4">{icon}</span>}
      {children}
    </button>
  );
};
