type Props = {
  title: string;
  children: React.ReactNode;
};

export const FormPageLayout = ({ title, children }: Props) => {
  return (
    <div className="page-container">
      <h2 className="page-heading">{title}</h2>
      {children}
    </div>
  );
};
